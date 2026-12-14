import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { FormBuilderClient } from "@/components/admin/FormBuilderClient";
import type { DynamicFormField, DynamicFormRecord } from "@/types/forms";

export default async function AdminFormDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireStaffRole(["admin", "registration_manager"]);
  const { id } = await params;
  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return (
      <div className="border border-forest/15 bg-white p-6 text-sm text-muted">
        Chưa kết nối Supabase để chỉnh sửa biểu mẫu.
      </div>
    );
  }

  const { data: form } = await supabase
    .from("registration_forms")
    .select("*")
    .eq("id", id)
    .single();

  if (!form) notFound();

  const { data: versions } = await supabase
    .from("registration_form_versions")
    .select("id, version_number, fields_schema, created_at")
    .eq("form_id", id)
    .order("version_number", { ascending: false });

  const activeVer =
    versions?.find((v) => v.id === form.active_version_id) ?? versions?.[0];
  const initialFields =
    (activeVer?.fields_schema as DynamicFormField[] | undefined) ?? [];

  return (
    <div className="space-y-4">
      <Link
        href="/admin/forms"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Quay lại danh sách Form
      </Link>

      <FormBuilderClient
        form={form as DynamicFormRecord}
        initialFields={initialFields}
        versions={(versions ?? []).map((v) => ({
          id: v.id,
          version_number: v.version_number,
          created_at: v.created_at,
        }))}
      />
    </div>
  );
}
