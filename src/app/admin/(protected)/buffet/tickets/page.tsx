import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminBuffetTicketsPage() {
  await requireStaffRole(["admin", "payment_manager", "checkin_staff"]);
  const supabase = await createSupabaseServerClient();

  let tickets: Array<{
    id: string;
    ticket_code: string;
    holder_name: string;
    status: string;
    issued_at: string | null;
    checked_in_at: string | null;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("buffet_tickets")
      .select("id, ticket_code, holder_name, status, issued_at, checked_in_at")
      .order("created_at", { ascending: false });
    tickets = data ?? [];
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink">
          Danh sách Vé điện tử Buffet
        </h1>
        <p className="mt-1 text-sm text-muted">
          Mỗi vé được gắn mã định danh và chữ ký QR riêng biệt để phục vụ
          check-in một lần.
        </p>
      </div>

      <div className="overflow-x-auto border border-forest/15 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-forest/15 bg-beige/50 text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3">Mã vé</th>
              <th className="px-4 py-3">Chủ vé</th>
              <th className="px-4 py-3">Trạng thái</th>
              <th className="px-4 py-3">Thời gian Check-in</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest/10">
            {tickets.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-muted">
                  Chưa có vé điện tử nào được phát hành.
                </td>
              </tr>
            ) : (
              tickets.map((t) => (
                <tr key={t.id}>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-forest">
                    {t.ticket_code}
                  </td>
                  <td className="px-4 py-3 font-medium">{t.holder_name}</td>
                  <td className="px-4 py-3 text-xs font-semibold uppercase">
                    {t.status}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted">
                    {t.checked_in_at
                      ? new Date(t.checked_in_at).toLocaleString("vi-VN", {
                          timeZone: "Asia/Ho_Chi_Minh",
                        })
                      : "—"}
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
