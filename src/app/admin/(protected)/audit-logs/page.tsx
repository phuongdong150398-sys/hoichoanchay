import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminAuditLogsPage() {
  await requireStaffRole(["admin"]);
  const supabase = await createSupabaseServerClient();

  let logs: Array<{
    id: string;
    action: string;
    entity_type: string;
    entity_id: string | null;
    created_at: string;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("audit_logs")
      .select("id, action, entity_type, entity_id, created_at")
      .order("created_at", { ascending: false })
      .limit(100);
    logs = data ?? [];
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Nhật ký Kiểm toán Hệ thống (Audit Logs)
        </h1>
        <p className="mt-1 text-sm text-muted">
          Ghi nhận toàn bộ thao tác duyệt hồ sơ, xác nhận thanh toán, cấp vé và
          thay đổi phân quyền.
        </p>
      </div>

      <div className="overflow-x-auto border border-forest/15 bg-white text-ink">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-forest/15 bg-beige/50 text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3">Hành động</th>
              <th className="px-4 py-3">Đối tượng</th>
              <th className="px-4 py-3">Mã đối tượng</th>
              <th className="px-4 py-3">Thời gian</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest/10">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-muted">
                  Chưa có bản ghi audit nào.
                </td>
              </tr>
            ) : (
              logs.map((l) => (
                <tr key={l.id}>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-forest">
                    {l.action}
                  </td>
                  <td className="px-4 py-3 text-xs">{l.entity_type}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted">
                    {l.entity_id ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted">
                    {new Date(l.created_at).toLocaleString("vi-VN", {
                      timeZone: "Asia/Ho_Chi_Minh",
                    })}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
