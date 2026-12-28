import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  RegistrationsTableClient,
  type RegistrationRow,
} from "@/components/admin/RegistrationsTableClient";
import { toggleRegistrationTypeAction } from "@/features/admin/registration-actions";

const DEFAULT_TYPES = [
  { code: "visitor", name: "Khách tham quan" },
  { code: "buffet", name: "Buffet hơn 40 món" },
  { code: "workshop-gian-bep-xanh", name: "Workshop Gian bếp xanh" },
  { code: "ve-tranh-hoa-binh", name: "Vẽ tranh vì hòa bình" },
  { code: "workshop-sinh-khi", name: "Workshop Đánh thức sinh khí" },
  { code: "exhibitor", name: "Đăng ký Gian hàng" },
  { code: "volunteer", name: "Tình nguyện viên" },
  { code: "partner", name: "Đối tác & Nhà tài trợ" },
];

export default async function AdminRegistrationsPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    status?: string;
    type?: string;
    date?: string;
    page?: string;
  }>;
}) {
  await requireStaffRole(["admin", "registration_manager", "payment_manager"]);
  const { q, status, type, date, page = "1" } = await searchParams;
  const pageNum = Math.max(1, Number(page) || 1);
  const pageSize = 25;

  const supabase = await createSupabaseServerClient();
  let rows: RegistrationRow[] = [];
  let types: Array<{ id: string; code: string; name: string; is_enabled: boolean }> = [];

  if (supabase) {
    const { data: typeData } = await supabase
      .from("registration_types")
      .select("id, code, name, is_enabled")
      .order("sort_order");
    types = typeData ?? [];

    let query = supabase
      .from("registrations")
      .select(
        "id, registration_code, full_name, phone, email, registration_type_code, attendee_count, status, created_at"
      )
      .is("deleted_at", null)
      .order("created_at", { ascending: false })
      .range((pageNum - 1) * pageSize, pageNum * pageSize - 1);

    if (status && status !== "all") query = query.eq("status", status);
    if (type && type !== "all") query = query.eq("registration_type_code", type);
    if (date && date !== "all") query = query.eq("attendance_date", date);
    if (q) {
      query = query.or(
        `full_name.ilike.%${q}%,phone.ilike.%${q}%,email.ilike.%${q}%,registration_code.ilike.%${q}%`
      );
    }

    const { data } = await query;
    rows = data ?? [];
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Quản lý Hồ sơ Đăng ký
        </h1>
        <p className="mt-1 text-sm text-muted">
          Quản lý tập trung mọi loại đăng ký, lọc nâng cao, thao tác hàng loạt
          và cấu hình bật/tắt từng loại.
        </p>
      </div>

      {/* Configurable Registration Types Quick Toggles */}
      {types.length > 0 && (
        <div className="border border-forest/15 bg-white p-4 text-ink">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Bật / tắt nhanh loại đăng ký
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {types.map((t) => (
              <form key={t.id} action={toggleRegistrationTypeAction}>
                <input type="hidden" name="id" value={t.id} />
                <input
                  type="hidden"
                  name="nextEnabled"
                  value={t.is_enabled ? "false" : "true"}
                />
                <button
                  type="submit"
                  className={`cursor-pointer border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    t.is_enabled
                      ? "border-forest bg-forest/10 text-forest"
                      : "border-gray-300 bg-gray-100 text-gray-500"
                  }`}
                >
                  {t.name}: {t.is_enabled ? "Đang bật" : "Đang tắt"}
                </button>
              </form>
            ))}
          </div>
        </div>
      )}

      {/* Server-side Search & Filter */}
      <form className="flex flex-wrap gap-3 border border-forest/15 bg-white p-4 text-ink">
        <input
          type="text"
          name="q"
          defaultValue={q ?? ""}
          placeholder="Tìm theo tên, SĐT, email, mã đăng ký..."
          className="min-w-[220px] flex-1 border border-forest/20 px-3.5 py-2 text-sm focus:border-forest focus:outline-none"
        />
        <select
          name="type"
          defaultValue={type ?? "all"}
          className="border border-forest/20 px-3 py-2 text-sm"
        >
          <option value="all">Tất cả loại đăng ký</option>
          {(types.length > 0 ? types : DEFAULT_TYPES).map((t) => (
            <option key={t.code} value={t.code}>
              {t.name}
            </option>
          ))}
        </select>
        <select
          name="date"
          defaultValue={date ?? "all"}
          className="border border-forest/20 px-3 py-2 text-sm"
        >
          <option value="all">Tất cả ngày tham dự</option>
          <option value="2026-12-31">31/12/2026 (Gieo Mầm)</option>
          <option value="2027-01-01">01/01/2027 (Lan Tỏa)</option>
          <option value="2027-01-02">02/01/2027 (Kết Nối)</option>
        </select>
        <select
          name="status"
          defaultValue={status ?? "all"}
          className="border border-forest/20 px-3 py-2 text-sm"
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="pending">Chờ xác nhận</option>
          <option value="confirmed">Đã xác nhận</option>
          <option value="waitlisted">Danh sách chờ</option>
          <option value="rejected">Từ chối</option>
          <option value="cancelled">Đã hủy</option>
        </select>
        <button
          type="submit"
          className="cursor-pointer bg-forest px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white"
        >
          Lọc dữ liệu
        </button>
      </form>

      <RegistrationsTableClient
        rows={rows}
        types={types.length > 0 ? types : DEFAULT_TYPES}
      />
    </div>
  );
}
