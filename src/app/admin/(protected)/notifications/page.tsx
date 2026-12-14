import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminNotificationsPage() {
  await requireStaffRole([
    "admin",
    "content_editor",
    "registration_manager",
    "payment_manager",
    "checkin_staff",
  ]);
  const supabase = await createSupabaseServerClient();

  let items: Array<{
    id: string;
    title: string;
    message: string;
    category: string;
    created_at: string;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("admin_notifications")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);
    items = data ?? [];
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Trung tâm Thông báo
        </h1>
        <p className="mt-1 text-sm text-muted">
          Cảnh báo đăng ký mới, thanh toán chờ duyệt và cảnh báo sắp hết chỗ.
        </p>
      </div>

      <div className="border border-forest/15 bg-white p-6 text-ink">
        {items.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted">
            Chưa có thông báo nào trong hệ thống.
          </p>
        ) : (
          <ul className="divide-y divide-forest/10">
            {items.map((n) => (
              <li key={n.id} className="py-3">
                <p className="font-semibold text-sm">{n.title}</p>
                <p className="mt-0.5 text-xs text-muted">{n.message}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
