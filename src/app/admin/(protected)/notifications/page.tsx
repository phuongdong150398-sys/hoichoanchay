import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  createNotificationAction,
  markNotificationsReadAction,
} from "@/features/admin/cms-actions";

export default async function AdminNotificationsPage() {
  const session = await requireStaffRole([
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
    is_read: boolean;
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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold">
            Trung tâm Thông báo
          </h1>
          <p className="mt-1 text-sm text-muted">
            Cảnh báo đăng ký mới, thanh toán chờ duyệt và thông báo nội bộ Ban
            Tổ chức.
          </p>
        </div>
        <form action={markNotificationsReadAction}>
          <button
            type="submit"
            className="cursor-pointer border border-forest/25 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-forest hover:bg-beige"
          >
            Đánh dấu tất cả đã đọc
          </button>
        </form>
      </div>

      {session.roles.includes("admin") && (
        <form
          action={createNotificationAction}
          className="space-y-3 border border-forest/20 bg-white p-6 text-ink"
        >
          <h2 className="font-serif text-lg font-semibold">
            + Tạo thông báo nội bộ
          </h2>
          <input
            name="title"
            required
            placeholder="Tiêu đề thông báo..."
            className="w-full border border-forest/20 px-3 py-2 text-sm"
          />
          <textarea
            name="message"
            required
            rows={2}
            placeholder="Nội dung thông báo gửi các bộ phận..."
            className="w-full border border-forest/20 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="cursor-pointer bg-forest px-4 py-2 text-xs font-bold uppercase tracking-wider text-white"
          >
            Gửi thông báo
          </button>
        </form>
      )}

      <div className="border border-forest/15 bg-white p-6 text-ink">
        {items.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted">
            Chưa có thông báo nào trong hệ thống.
          </p>
        ) : (
          <ul className="divide-y divide-forest/10">
            {items.map((n) => (
              <li
                key={n.id}
                className={`py-3 ${n.is_read ? "opacity-65" : ""}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold">{n.title}</p>
                  <span className="text-[11px] text-muted">
                    {new Date(n.created_at).toLocaleString("vi-VN", {
                      timeZone: "Asia/Ho_Chi_Minh",
                    })}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted">{n.message}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
