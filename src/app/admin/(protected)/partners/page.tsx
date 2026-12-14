import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminPartnersPage() {
  await requireStaffRole(["admin", "content_editor"]);
  const supabase = await createSupabaseServerClient();

  let partners: Array<{
    id: string;
    name: string;
    tier: string;
    is_confirmed: boolean;
    is_published: boolean;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("partners")
      .select("id, name, tier, is_confirmed, is_published")
      .order("sort_order");
    partners = data ?? [];
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink">
          Quản lý Đơn vị đồng hành & Tài trợ
        </h1>
        <p className="mt-1 text-sm text-muted">
          Chỉ những đơn vị có <code>is_confirmed = true</code> và{" "}
          <code>is_published = true</code> mới được hiển thị công khai.
        </p>
      </div>

      <div className="border border-forest/15 bg-white p-6 text-sm text-muted">
        {partners.length === 0
          ? "Chưa có đơn vị tài trợ/đồng hành nào được xác nhận."
          : `${partners.length} đơn vị trong hệ thống.`}
      </div>
    </div>
  );
}
