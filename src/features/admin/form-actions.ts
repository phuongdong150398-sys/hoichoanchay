"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import type { DynamicFormField } from "@/types/forms";
import { writeAuditLog } from "@/lib/audit/log";

export async function createFormAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "registration_manager"]);
  const title = String(formData.get("title") ?? "").trim();
  const slug = String(formData.get("slug") ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-");
  const description = String(formData.get("description") ?? "").trim();

  if (!title || !slug) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const defaultFields: DynamicFormField[] = [
    {
      id: "f-name",
      key: "full_name",
      type: "short_text",
      label: "Họ và tên",
      placeholder: "Nhập họ và tên",
      required: true,
      enabled: true,
      step: 1,
    },
    {
      id: "f-phone",
      key: "phone",
      type: "phone",
      label: "Số điện thoại",
      placeholder: "0984 283 607",
      required: true,
      enabled: true,
      step: 1,
    },
    {
      id: "f-email",
      key: "email",
      type: "email",
      label: "Email",
      placeholder: "email@example.com",
      required: false,
      enabled: true,
      step: 1,
    },
    {
      id: "f-consent",
      key: "privacy_consent",
      type: "consent_checkbox",
      label: "Tôi đồng ý cho Ban Tổ chức xử lý dữ liệu phục vụ sự kiện.",
      required: true,
      enabled: true,
      step: 1,
    },
  ];

  const { data: form, error } = await admin
    .from("registration_forms")
    .insert({
      title,
      slug,
      description,
      status: "draft",
      created_by: session.userId,
    })
    .select("id")
    .single();

  if (error || !form) return;

  const { data: version } = await admin
    .from("registration_form_versions")
    .insert({
      form_id: form.id,
      version_number: 1,
      fields_schema: defaultFields,
      created_by: session.userId,
    })
    .select("id")
    .single();

  if (version) {
    await admin
      .from("registration_forms")
      .update({ active_version_id: version.id })
      .eq("id", form.id);
  }

  await writeAuditLog({
    actorId: session.userId,
    action: "create_registration_form",
    entityType: "registration_forms",
    entityId: form.id,
    newData: { title, slug },
  });

  revalidatePath("/admin/forms");
  redirect(`/admin/forms/${form.id}`);
}

export async function saveFormBuilderAction(input: {
  formId: string;
  title: string;
  description: string;
  status: "draft" | "published" | "archived";
  maxRegistrations: number | null;
  autoConfirm: boolean;
  enableWaitlist: boolean;
  issueQrTicket: boolean;
  isMultiStep: boolean;
  dedupeRule: "none" | "phone" | "email" | "phone_or_email";
  successMessage: string;
  fullMessage: string;
  fields: DynamicFormField[];
}) {
  const session = await requireStaffRole(["admin", "registration_manager"]);
  const admin = createSupabaseAdminClient();
  if (!admin) return { ok: false, error: "Chưa cấu hình Supabase" };

  const { data: latestVer } = await admin
    .from("registration_form_versions")
    .select("version_number")
    .eq("form_id", input.formId)
    .order("version_number", { ascending: false })
    .limit(1)
    .single();

  const nextVersionNum = (latestVer?.version_number ?? 0) + 1;

  const { data: newVer, error: verErr } = await admin
    .from("registration_form_versions")
    .insert({
      form_id: input.formId,
      version_number: nextVersionNum,
      fields_schema: input.fields,
      created_by: session.userId,
    })
    .select("id")
    .single();

  if (verErr || !newVer) {
    return { ok: false, error: "Không thể lưu phiên bản biểu mẫu." };
  }

  await admin
    .from("registration_forms")
    .update({
      title: input.title,
      description: input.description,
      status: input.status,
      max_registrations: input.maxRegistrations,
      auto_confirm: input.autoConfirm,
      enable_waitlist: input.enableWaitlist,
      issue_qr_ticket: input.issueQrTicket,
      is_multi_step: input.isMultiStep,
      dedupe_rule: input.dedupeRule,
      success_message: input.successMessage,
      full_message: input.fullMessage,
      active_version_id: newVer.id,
    })
    .eq("id", input.formId);

  await writeAuditLog({
    actorId: session.userId,
    action: "save_registration_form_version",
    entityType: "registration_forms",
    entityId: input.formId,
    newData: { version: nextVersionNum, status: input.status },
  });

  revalidatePath("/admin/forms");
  revalidatePath(`/admin/forms/${input.formId}`);
  return { ok: true, versionNumber: nextVersionNum };
}

export async function duplicateFormAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "registration_manager"]);
  const sourceId = String(formData.get("formId") ?? "");
  if (!sourceId) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const { data: src } = await admin
    .from("registration_forms")
    .select("*")
    .eq("id", sourceId)
    .single();
  if (!src) return;

  const { data: ver } = await admin
    .from("registration_form_versions")
    .select("fields_schema")
    .eq("id", src.active_version_id)
    .single();

  const newSlug = `${src.slug}-copy-${Date.now().toString().slice(-4)}`;
  const { data: created } = await admin
    .from("registration_forms")
    .insert({
      title: `${src.title} (Bản sao)`,
      slug: newSlug,
      description: src.description,
      status: "draft",
      max_registrations: src.max_registrations,
      auto_confirm: src.auto_confirm,
      enable_waitlist: src.enable_waitlist,
      issue_qr_ticket: src.issue_qr_ticket,
      is_multi_step: src.is_multi_step,
      dedupe_rule: src.dedupe_rule,
      success_message: src.success_message,
      full_message: src.full_message,
      created_by: session.userId,
    })
    .select("id")
    .single();

  if (created) {
    const { data: newVer } = await admin
      .from("registration_form_versions")
      .insert({
        form_id: created.id,
        version_number: 1,
        fields_schema: ver?.fields_schema ?? [],
        created_by: session.userId,
      })
      .select("id")
      .single();

    if (newVer) {
      await admin
        .from("registration_forms")
        .update({ active_version_id: newVer.id })
        .eq("id", created.id);
    }
  }

  revalidatePath("/admin/forms");
}
