import Link from "next/link";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminRunnersPage() {
  await requireStaffRole(["admin", "registration_manager"]);
  const supabase = await createSupabaseServerClient();

  let runners: Array<{
    id: string;
    full_name: string;
    birth_year: number;
    phone: string;
    organization: string;
    distance: string;
    shirt_size: string;
    emergency_contact_name: string;
    emergency_contact_phone: string;
    status: string;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("runners")
      .select("*")
      .order("created_at", { ascending: false });
    runners = data ?? [];
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ink">
            Hồ sơ Lưu trữ Cũ (Không còn trong Chương trình mới)
          </h1>
          <p className="mt-1 text-sm text-muted">
            Danh sách lưu trữ chỉ đọc từ cấu trúc trước đây, giữ nguyên để bảo
            toàn dữ liệu lịch sử.
          </p>
        </div>
        <Link
          href="/api/admin/export?type=runners"
          className="inline-flex items-center justify-center bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-forest-dark"
        >
          Xuất Excel (.xlsx)
        </Link>
      </div>

      <div className="overflow-x-auto border border-forest/15 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-forest/15 bg-beige/50 text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3">Vận động viên</th>
              <th className="px-4 py-3">Năm sinh / ĐT</th>
              <th className="px-4 py-3">Cự ly / Size áo</th>
              <th className="px-4 py-3">Liên hệ khẩn cấp</th>
              <th className="px-4 py-3">Trạng thái</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest/10">
            {runners.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted">
                  Chưa có vận động viên đăng ký (cổng đăng ký đang khóa chờ xác
                  nhận cung đường & an toàn).
                </td>
              </tr>
            ) : (
              runners.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-3 font-medium">
                    {r.full_name}
                    {r.organization && (
                      <span className="block text-xs text-muted">
                        {r.organization}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <p>{r.birth_year}</p>
                    <p className="text-muted">{r.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <p className="font-semibold text-forest">{r.distance}</p>
                    <p className="text-muted">{r.shirt_size || "—"}</p>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <p>{r.emergency_contact_name}</p>
                    <p className="text-muted">{r.emergency_contact_phone}</p>
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold uppercase">
                    {r.status}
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
