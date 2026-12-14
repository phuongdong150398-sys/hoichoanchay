import Link from "next/link";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { updateExhibitorStatusAction } from "@/features/admin/actions";

const STATUS_LABELS: Record<string, string> = {
  submitted: "Mới nộp",
  under_review: "Đang xem xét",
  need_info: "Cần bổ sung",
  approved: "Đã duyệt",
  rejected: "Từ chối",
};

export default async function AdminExhibitorsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  await requireStaffRole(["admin", "registration_manager"]);
  const { status, q } = await searchParams;
  const supabase = await createSupabaseServerClient();

  let rows: Array<{
    id: string;
    business_name: string;
    representative_name: string;
    phone: string;
    email: string;
    product_category: string;
    booth_count: number;
    status: string;
    admin_notes: string;
    created_at: string;
  }> = [];

  if (supabase) {
    let query = supabase
      .from("exhibitors")
      .select("*")
      .order("created_at", { ascending: false });

    if (status && status !== "all") {
      query = query.eq("status", status);
    }
    if (q) {
      query = query.or(
        `business_name.ilike.%${q}%,representative_name.ilike.%${q}%,phone.ilike.%${q}%`
      );
    }
    const { data } = await query;
    rows = data ?? [];
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ink">
            Quản lý Đăng ký Gian hàng
          </h1>
          <p className="mt-1 text-sm text-muted">
            Xem xét, cập nhật trạng thái và xuất danh sách Excel.
          </p>
        </div>
        <Link
          href="/api/admin/export?type=exhibitors"
          className="inline-flex items-center justify-center bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-forest-dark"
        >
          Xuất Excel (.xlsx)
        </Link>
      </div>

      <form className="flex flex-wrap gap-3 border border-forest/15 bg-white p-4">
        <input
          type="text"
          name="q"
          defaultValue={q ?? ""}
          placeholder="Tìm theo tên doanh nghiệp, đại diện, SĐT..."
          className="min-w-[240px] flex-1 border border-forest/20 px-3.5 py-2 text-sm focus:border-forest focus:outline-none"
        />
        <select
          name="status"
          defaultValue={status ?? "all"}
          className="border border-forest/20 px-3.5 py-2 text-sm focus:border-forest focus:outline-none"
        >
          <option value="all">Tất cả trạng thái</option>
          {Object.entries(STATUS_LABELS).map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white"
        >
          Lọc
        </button>
      </form>

      <div className="overflow-x-auto border border-forest/15 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-forest/15 bg-beige/50 text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3">Thương hiệu</th>
              <th className="px-4 py-3">Đại diện & Liên hệ</th>
              <th className="px-4 py-3">Danh mục / SL</th>
              <th className="px-4 py-3">Trạng thái</th>
              <th className="px-4 py-3">Cập nhật</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest/10">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted">
                  Chưa có hồ sơ đăng ký nào.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="align-top">
                  <td className="px-4 py-4 font-medium text-ink">
                    {row.business_name}
                  </td>
                  <td className="px-4 py-4 text-xs text-muted">
                    <p className="font-semibold text-ink">
                      {row.representative_name}
                    </p>
                    <p>{row.phone}</p>
                    <p>{row.email}</p>
                  </td>
                  <td className="px-4 py-4 text-xs">
                    <p>{row.product_category}</p>
                    <p className="font-semibold text-forest">
                      {row.booth_count} gian hàng
                    </p>
                  </td>
                  <td className="px-4 py-4 text-xs font-semibold">
                    {STATUS_LABELS[row.status] ?? row.status}
                  </td>
                  <td className="px-4 py-4">
                    <form
                      action={updateExhibitorStatusAction}
                      className="flex flex-col gap-2"
                    >
                      <input type="hidden" name="id" value={row.id} />
                      <input
                        type="text"
                        name="adminNotes"
                        defaultValue={row.admin_notes}
                        placeholder="Ghi chú nội bộ..."
                        className="border border-forest/20 px-2.5 py-1 text-xs"
                      />
                      <div className="flex gap-2">
                        <select
                          name="status"
                          defaultValue={row.status}
                          className="border border-forest/20 px-2.5 py-1.5 text-xs"
                        >
                          {Object.entries(STATUS_LABELS).map(([k, label]) => (
                            <option key={k} value={k}>
                              {label}
                            </option>
                          ))}
                        </select>
                        <button
                          type="submit"
                          className="cursor-pointer bg-forest px-3 py-1.5 text-xs font-semibold text-white hover:bg-forest-dark"
                        >
                          Lưu
                        </button>
                      </div>
                    </form>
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
