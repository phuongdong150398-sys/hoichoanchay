import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  createPartnerAction,
  deletePartnerAction,
  togglePartnerAction,
} from "@/features/admin/cms-actions";

const TIER_LABELS: Record<string, string> = {
  organizer: "Đại diện tổ chức",
  co_organizer: "Đơn vị đồng tổ chức",
  sponsor: "Nhà tài trợ",
  media_partner: "Bảo trợ truyền thông",
};

export default async function AdminPartnersPage() {
  await requireStaffRole(["admin", "content_editor"]);
  const supabase = await createSupabaseServerClient();

  let partners: Array<{
    id: string;
    name: string;
    tier: string;
    website_url: string | null;
    is_confirmed: boolean;
    is_published: boolean;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("partners")
      .select("id, name, tier, website_url, is_confirmed, is_published")
      .order("sort_order");
    partners = data ?? [];
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Quản lý Đơn vị đồng hành & Tài trợ
        </h1>
        <p className="mt-1 text-sm text-muted">
          Chỉ những đơn vị được đánh dấu <strong>Đã xác nhận</strong> và{" "}
          <strong>Hiển thị</strong> mới được công bố trên website.
        </p>
      </div>

      {/* Add Partner Form */}
      <form
        action={createPartnerAction}
        className="space-y-4 border border-forest/20 bg-white p-6 text-ink"
      >
        <h2 className="font-serif text-xl font-semibold">
          + Thêm đơn vị đồng hành / tài trợ
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold uppercase">
              Tên đơn vị *
            </label>
            <input
              name="name"
              required
              placeholder="VD: Công ty TNHH..."
              className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase">
              Nhóm vai trò
            </label>
            <select
              name="tier"
              className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
            >
              {Object.entries(TIER_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase">
              Website (tùy chọn)
            </label>
            <input
              name="websiteUrl"
              type="url"
              placeholder="https://..."
              className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-6 text-xs">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              name="isConfirmed"
              className="h-4 w-4 accent-forest"
            />
            <span>Đã có văn bản xác nhận chính thức</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              name="isPublished"
              className="h-4 w-4 accent-forest"
            />
            <span>Hiển thị công khai</span>
          </label>
        </div>
        <button
          type="submit"
          className="cursor-pointer bg-forest px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-forest-dark"
        >
          Thêm đơn vị
        </button>
      </form>

      {/* Partners Table */}
      <div className="overflow-x-auto border border-forest/15 bg-white text-ink">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-forest/15 bg-beige/50 text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3">Đơn vị</th>
              <th className="px-4 py-3">Nhóm</th>
              <th className="px-4 py-3">Xác nhận</th>
              <th className="px-4 py-3">Hiển thị</th>
              <th className="px-4 py-3">Xóa</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest/10">
            {partners.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted">
                  Chưa có đơn vị tài trợ/đồng hành nào.
                </td>
              </tr>
            ) : (
              partners.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3 font-medium">
                    {p.name}
                    {p.website_url && (
                      <span className="block text-xs text-muted">
                        {p.website_url}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {TIER_LABELS[p.tier] ?? p.tier}
                  </td>
                  <td className="px-4 py-3">
                    <form action={togglePartnerAction}>
                      <input type="hidden" name="id" value={p.id} />
                      <input type="hidden" name="field" value="is_confirmed" />
                      <input
                        type="hidden"
                        name="nextVal"
                        value={p.is_confirmed ? "false" : "true"}
                      />
                      <button
                        type="submit"
                        className={`cursor-pointer border px-2.5 py-1 text-xs font-semibold ${
                          p.is_confirmed
                            ? "border-forest bg-forest/10 text-forest"
                            : "border-gray-300 text-muted"
                        }`}
                      >
                        {p.is_confirmed ? "Đã xác nhận" : "Chưa xác nhận"}
                      </button>
                    </form>
                  </td>
                  <td className="px-4 py-3">
                    <form action={togglePartnerAction}>
                      <input type="hidden" name="id" value={p.id} />
                      <input type="hidden" name="field" value="is_published" />
                      <input
                        type="hidden"
                        name="nextVal"
                        value={p.is_published ? "false" : "true"}
                      />
                      <button
                        type="submit"
                        className={`cursor-pointer border px-2.5 py-1 text-xs font-semibold ${
                          p.is_published
                            ? "border-forest bg-forest text-white"
                            : "border-gray-300 text-muted"
                        }`}
                      >
                        {p.is_published ? "Đang hiện" : "Đang ẩn"}
                      </button>
                    </form>
                  </td>
                  <td className="px-4 py-3">
                    <form action={deletePartnerAction}>
                      <input type="hidden" name="id" value={p.id} />
                      <button
                        type="submit"
                        className="cursor-pointer text-xs font-semibold text-red-700 hover:underline"
                      >
                        Xóa
                      </button>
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
