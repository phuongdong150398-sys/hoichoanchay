"use server";

import { randomBytes } from "crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { signTicketToken } from "@/lib/qr/token";
import { writeAuditLog } from "@/lib/audit/log";

function genRegCode(): string {
  return `VFF27-REG-${randomBytes(3).toString("hex").toUpperCase()}`;
}

function genTicketCode(): string {
  return `VFF27-TK-${randomBytes(4).toString("hex").toUpperCase()}`;
}

async function issueEventTicketIfMissing(
  registrationId: string,
  holderName: string,
  typeLabel: string,
  attendanceDate: string | null,
  activitySlug: string | null
) {
  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const { data: existing } = await admin
    .from("event_tickets")
    .select("id")
    .eq("registration_id", registrationId)
    .eq("status", "issued")
    .limit(1);

  if (existing && existing.length > 0) return;

  const ticketCode = genTicketCode();
  await admin.from("event_tickets").insert({
    registration_id: registrationId,
    ticket_code: ticketCode,
    qr_token: signTicketToken(ticketCode),
    ticket_type_label: typeLabel,
    holder_name: holderName,
    allowed_dates: attendanceDate ? [attendanceDate] : [],
    allowed_activities: activitySlug ? [activitySlug] : [],
    status: "issued",
  });
}

const manualRegSchema = z.object({
  fullName: z.string().trim().min(2),
  phone: z.string().trim().min(8),
  email: z.string().trim().optional().default(""),
  registrationTypeCode: z.string().trim().min(1),
  attendeeCount: z.coerce.number().int().min(1).max(100).default(1),
  attendanceDate: z.string().optional().default(""),
  notes: z.string().optional().default(""),
  status: z
    .enum(["pending", "confirmed", "rejected", "cancelled", "waitlisted"])
    .default("confirmed"),
});

export async function createManualRegistrationAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "registration_manager"]);
  const parsed = manualRegSchema.safeParse({
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    email: formData.get("email") ?? "",
    registrationTypeCode: formData.get("registrationTypeCode"),
    attendeeCount: formData.get("attendeeCount") ?? 1,
    attendanceDate: formData.get("attendanceDate") ?? "",
    notes: formData.get("notes") ?? "",
    status: formData.get("status") ?? "confirmed",
  });
  if (!parsed.success) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const regCode = genRegCode();
  const { data: inserted } = await admin
    .from("registrations")
    .insert({
      registration_code: regCode,
      registration_type_code: parsed.data.registrationTypeCode,
      full_name: parsed.data.fullName,
      phone: parsed.data.phone,
      email: parsed.data.email || null,
      attendee_count: parsed.data.attendeeCount,
      attendance_date: parsed.data.attendanceDate || null,
      notes: parsed.data.notes,
      source: "admin_manual",
      status: parsed.data.status,
    })
    .select("id")
    .single();

  if (inserted && parsed.data.status === "confirmed") {
    await issueEventTicketIfMissing(
      inserted.id,
      parsed.data.fullName,
      parsed.data.registrationTypeCode,
      parsed.data.attendanceDate || null,
      null
    );
  }

  await writeAuditLog({
    actorId: session.userId,
    action: "create_manual_registration",
    entityType: "registrations",
    entityId: inserted?.id ?? null,
    newData: { registration_code: regCode, ...parsed.data },
  });

  revalidatePath("/admin/registrations");
  revalidatePath("/admin/tickets");
  revalidatePath("/admin");
}

export async function updateRegistrationStatusAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "registration_manager"]);
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (
    !id ||
    !["pending", "confirmed", "rejected", "cancelled", "waitlisted"].includes(
      status
    )
  ) {
    return;
  }

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const { data: existing } = await admin
    .from("registrations")
    .select(
      "id, status, full_name, registration_type_code, attendance_date, activity_slug"
    )
    .eq("id", id)
    .single();
  if (!existing) return;

  await admin.from("registrations").update({ status }).eq("id", id);

  if (status === "confirmed") {
    await issueEventTicketIfMissing(
      existing.id,
      existing.full_name,
      existing.registration_type_code,
      existing.attendance_date,
      existing.activity_slug
    );
  }

  await writeAuditLog({
    actorId: session.userId,
    action: "update_registration_status",
    entityType: "registrations",
    entityId: id,
    oldData: { status: existing.status },
    newData: { status },
  });

  revalidatePath("/admin/registrations");
  revalidatePath(`/admin/registrations/${id}`);
  revalidatePath("/admin/tickets");
  revalidatePath("/admin");
}

export async function bulkUpdateRegistrationsAction(
  ids: string[],
  status: "confirmed" | "rejected" | "cancelled"
) {
  const session = await requireStaffRole(["admin", "registration_manager"]);
  if (ids.length === 0) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin.from("registrations").update({ status }).in("id", ids);

  if (status === "confirmed") {
    const { data: rows } = await admin
      .from("registrations")
      .select(
        "id, full_name, registration_type_code, attendance_date, activity_slug"
      )
      .in("id", ids);
    for (const r of rows ?? []) {
      await issueEventTicketIfMissing(
        r.id,
        r.full_name,
        r.registration_type_code,
        r.attendance_date,
        r.activity_slug
      );
    }
  }

  await writeAuditLog({
    actorId: session.userId,
    action: "bulk_update_registrations",
    entityType: "registrations",
    newData: { count: ids.length, status },
  });

  revalidatePath("/admin/registrations");
  revalidatePath("/admin/tickets");
  revalidatePath("/admin");
}

export async function softDeleteRegistrationAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "registration_manager"]);
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin
    .from("registrations")
    .update({ deleted_at: new Date().toISOString() })
    .eq("id", id);

  await writeAuditLog({
    actorId: session.userId,
    action: "soft_delete_registration",
    entityType: "registrations",
    entityId: id,
  });

  revalidatePath("/admin/registrations");
  revalidatePath("/admin");
}

export async function toggleRegistrationTypeAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "registration_manager"]);
  const id = String(formData.get("id") ?? "");
  const nextEnabled = formData.get("nextEnabled") === "true";
  if (!id) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin
    .from("registration_types")
    .update({ is_enabled: nextEnabled })
    .eq("id", id);

  await writeAuditLog({
    actorId: session.userId,
    action: "toggle_registration_type",
    entityType: "registration_types",
    entityId: id,
    newData: { is_enabled: nextEnabled },
  });

  revalidatePath("/admin/registrations");
}

export async function importRegistrationsAction(
  rows: Array<{
    fullName: string;
    phone: string;
    email?: string;
    registrationTypeCode: string;
    attendeeCount?: number;
  }>
) {
  const session = await requireStaffRole(["admin", "registration_manager"]);
  const admin = createSupabaseAdminClient();
  if (!admin || rows.length === 0) return { ok: false, count: 0 };

  const payload = rows.map((r) => ({
    registration_code: genRegCode(),
    full_name: r.fullName,
    phone: r.phone,
    email: r.email || null,
    registration_type_code: r.registrationTypeCode || "visitor",
    attendee_count: r.attendeeCount ?? 1,
    source: "csv_import",
    status: "pending",
  }));

  const { error } = await admin.from("registrations").insert(payload);
  if (error) return { ok: false, count: 0 };

  await writeAuditLog({
    actorId: session.userId,
    action: "import_registrations_csv",
    entityType: "registrations",
    newData: { count: payload.length },
  });

  revalidatePath("/admin/registrations");
  return { ok: true, count: payload.length };
}
