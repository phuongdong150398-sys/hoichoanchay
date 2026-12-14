import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { updateEventSettingsAction } from "@/features/admin/actions";

export default async function AdminSettingsPage() {
  await requireStaffRole(["admin"]);
  const supabase = await createSupabaseServerClient();

  let settings: {
    venue_name: string;
    venue_address: string;
    is_venue_confirmed: boolean;
    exhibitor_reg_open: boolean;
    buffet_reg_open: boolean;
    runner_reg_open: boolean;
    show_buffet_prices: boolean;
  } | null = null;

  if (supabase) {
    const { data } = await supabase
      .from("event_settings")
      .select("*")
      .limit(1)
      .single();
    settings = data;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink">
          Cài đặt Sự kiện & Cổng đăng ký
        </h1>
        <p className="mt-1 text-sm text-muted">
          Bật/tắt các cổng đăng ký công khai và hiển thị giá vé Buffet sau khi
          Ban Tổ chức chốt phương án chính thức.
        </p>
      </div>

      <form
        action={updateEventSettingsAction}
        className="max-w-2xl space-y-5 border border-forest/15 bg-white p-6 sm:p-8"
      >
        <div>
          <label
            htmlFor="venueName"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Tên địa điểm
          </label>
          <input
            id="venueName"
            name="venueName"
            type="text"
            defaultValue={settings?.venue_name ?? "Bảo tàng Quảng Trị"}
            className="mt-2 w-full border border-forest/20 px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="venueAddress"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Địa chỉ địa điểm
          </label>
          <input
            id="venueAddress"
            name="venueAddress"
            type="text"
            defaultValue={
              settings?.venue_address ??
              "08 Hùng Vương, phường Đồng Hới, tỉnh Quảng Trị"
            }
            className="mt-2 w-full border border-forest/20 px-4 py-2.5 text-sm"
          />
        </div>

        <div className="space-y-3 border-t border-forest/10 pt-4 text-sm">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="isVenueConfirmed"
              defaultChecked={settings?.is_venue_confirmed ?? false}
              className="h-4 w-4 accent-forest"
            />
            <span>Đã xác nhận chính thức địa điểm tổ chức</span>
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="exhibitorRegOpen"
              defaultChecked={settings?.exhibitor_reg_open ?? true}
              className="h-4 w-4 accent-forest"
            />
            <span>Mở cổng Đăng ký Gian hàng</span>
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="buffetRegOpen"
              defaultChecked={settings?.buffet_reg_open ?? false}
              className="h-4 w-4 accent-forest"
            />
            <span>Mở cổng Đặt vé Buffet 40 món</span>
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="showBuffetPrices"
              defaultChecked={settings?.show_buffet_prices ?? false}
              className="h-4 w-4 accent-forest"
            />
            <span>Hiển thị giá vé Buffet công khai</span>
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="runnerRegOpen"
              defaultChecked={settings?.runner_reg_open ?? false}
              className="h-4 w-4 accent-forest"
            />
            <span>Mở cổng Đăng ký Giải chạy bộ</span>
          </label>
        </div>

        <button
          type="submit"
          className="bg-forest px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-forest-dark"
        >
          Lưu cấu hình sự kiện
        </button>
      </form>
    </div>
  );
}
