import Link from "next/link";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminParticipantsPage() {
  await requireStaffRole(["admin", "registration_manager", "checkin_staff"]);
  const supabase = await createSupabaseServerClient();

  let participants: Array<{
    id: string;
    registration_code: string;
    full_name: string;
    phone: string;
    registration_type_code: string;
    attendee_count: number;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("registrations")
      .select(
        "id, registration_code, full_name, phone, registration_type_code, attendee_count"
      )
      .eq("status", "confirmed")
      .is("deleted_at", null)
      .order("created_at", { ascending: false })
      .limit(100);
    participants = data ?? [];
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Danh sách Khách tham dự (Đã xác nhận)
        </h1>
        <p className="mt-1 text-sm text-muted">
          Tổng hợp khách tham dự đã được xác nhận hợp lệ từ tất cả các chương
          trình.
        </p>
      </div>

      <div className="overflow-x-auto border border-forest/15 bg-white text-ink">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-forest/15 bg-beige/50 text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3">Mã đăng ký</th>
              <th className="px-4 py-3">Họ tên</th>
              <th className="px-4 py-3">Điện thoại</th>
              <th className="px-4 py-3">Chương trình</th>
              <th className="px-4 py-3">Số người</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest/10">
            {participants.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted">
                  Chưa có khách tham dự nào được xác nhận.
                </td>
              </tr>
            ) : (
              participants.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-forest">
                    {p.registration_code}
                  </td>
                  <td className="px-4 py-3 font-medium">{p.full_name}</td>
                  <td className="px-4 py-3 text-xs">{p.phone}</td>
                  <td className="px-4 py-3 text-xs uppercase">
                    {p.registration_type_code}
                  </td>
                  <td className="px-4 py-3">{p.attendee_count}</td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/registrations/${p.id}`}
                      className="text-xs font-semibold text-forest hover:underline"
                    >
                      Chi tiết
                    </Link>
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
