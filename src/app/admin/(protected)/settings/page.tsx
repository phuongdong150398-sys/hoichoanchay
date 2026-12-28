import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  syncOfficialPricingAndVenueAction,
  updateEventSettingsAction,
  updatePaymentConfigAction,
} from "@/features/admin/actions";
import { updateBuffetTicketTypeAction } from "@/features/admin/cms-actions";
import {
  normalizePaymentConfig,
  VIETQR_BANKS,
} from "@/lib/payments/vietqr";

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
    payment_config: Record<string, unknown> | null;
  } | null = null;

  let ticketTypes: Array<{
    id: string;
    code: string;
    name: string;
    price_vnd: number;
    is_active: boolean;
    is_price_confirmed: boolean;
  }> = [];

  if (supabase) {
    const [setRes, ttRes] = await Promise.all([
      supabase.from("event_settings").select("*").limit(1).single(),
      supabase.from("buffet_ticket_types").select("*").order("code"),
    ]);
    settings = setRes.data;
    ticketTypes = ttRes.data ?? [];
  }

  const payConfig = normalizePaymentConfig(settings?.payment_config);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold">
            Cài đặt Sự kiện, Cổng đăng ký & Giá vé Buffet
          </h1>
          <p className="mt-1 text-sm text-muted">
            Bật/tắt các cổng đăng ký công khai và cập nhật giá vé Buffet hơn 40 món
            trong Supabase.
          </p>
        </div>

        <form action={syncOfficialPricingAndVenueAction}>
          <button
            type="submit"
            className="cursor-pointer border border-forest bg-forest px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-forest-dark"
          >
            Đồng bộ Giá vé (129k / 59k) & Địa điểm chính thức
          </button>
        </form>
      </div>

      <form
        action={updateEventSettingsAction}
        className="max-w-2xl space-y-5 border border-forest/15 bg-white p-6 text-ink sm:p-8"
      >
        <h2 className="font-serif text-xl font-semibold">
          Thông tin địa điểm & Trạng thái cổng đăng ký
        </h2>
        <div>
          <label
            htmlFor="venueName"
            className="block text-xs font-semibold uppercase tracking-wider"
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
            className="block text-xs font-semibold uppercase tracking-wider"
          >
            Địa chỉ địa điểm
          </label>
          <input
            id="venueAddress"
            name="venueAddress"
            type="text"
            defaultValue={
              settings?.venue_address ?? "08 Hùng Vương, Đồng Hới, Quảng Trị"
            }
            className="mt-2 w-full border border-forest/20 px-4 py-2.5 text-sm"
          />
        </div>

        <div className="space-y-3 border-t border-forest/10 pt-4 text-sm">
          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              name="isVenueConfirmed"
              defaultChecked={settings?.is_venue_confirmed ?? false}
              className="h-4 w-4 accent-forest"
            />
            <span>Đã xác nhận chính thức địa điểm tổ chức</span>
          </label>
          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              name="exhibitorRegOpen"
              defaultChecked={settings?.exhibitor_reg_open ?? true}
              className="h-4 w-4 accent-forest"
            />
            <span>Mở cổng Đăng ký Gian hàng</span>
          </label>
          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              name="buffetRegOpen"
              defaultChecked={settings?.buffet_reg_open ?? true}
              className="h-4 w-4 accent-forest"
            />
            <span>Mở cổng Đặt vé Buffet hơn 40 món</span>
          </label>
          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              name="showBuffetPrices"
              defaultChecked={settings?.show_buffet_prices ?? true}
              className="h-4 w-4 accent-forest"
            />
            <span>Hiển thị giá vé Buffet công khai</span>
          </label>
          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              name="runnerRegOpen"
              defaultChecked={settings?.runner_reg_open ?? false}
              className="h-4 w-4 accent-forest"
            />
            <span>Mở cổng Đăng ký Workshop Dinh dưỡng & Vận động</span>
          </label>
        </div>

        <button
          type="submit"
          className="cursor-pointer bg-forest px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-forest-dark"
        >
          Lưu cấu hình sự kiện
        </button>
      </form>

      {/* Bank Account & VietQR Configuration */}
      <form
        action={updatePaymentConfigAction}
        className="max-w-2xl space-y-5 border border-forest/15 bg-white p-6 text-ink sm:p-8"
      >
        <div>
          <h2 className="font-serif text-xl font-semibold">
            Cấu hình Tài khoản Ngân hàng (VietQR) & Sức chứa Buffet
          </h2>
          <p className="mt-1 text-xs text-muted">
            Thay đổi ngân hàng, số tài khoản, tên chủ tài khoản hoặc tổng số
            suất Buffet bất cứ lúc nào.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider">
              Ngân hàng (Mã VietQR) *
            </label>
            <select
              name="bankId"
              defaultValue={payConfig.bank_id}
              className="mt-1.5 w-full border border-forest/20 px-3 py-2.5 text-sm"
            >
              {VIETQR_BANKS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.id} — {b.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider">
              Tên hiển thị Ngân hàng *
            </label>
            <input
              name="bankName"
              required
              defaultValue={payConfig.bank_name}
              className="mt-1.5 w-full border border-forest/20 px-3 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider">
              Số tài khoản *
            </label>
            <input
              name="accountNumber"
              required
              defaultValue={payConfig.account_number}
              className="mt-1.5 w-full border border-forest/20 px-3 py-2.5 font-mono text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider">
              Tên chủ tài khoản (Không dấu) *
            </label>
            <input
              name="accountName"
              required
              defaultValue={payConfig.account_name}
              className="mt-1.5 w-full border border-forest/20 px-3 py-2.5 text-sm uppercase"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider">
              Tổng sức chứa Buffet tối đa (số suất, để trống hoặc 0 nếu không giới hạn)
            </label>
            <input
              name="buffetMaxCapacity"
              type="number"
              min={0}
              defaultValue={payConfig.buffet_max_capacity ?? 400}
              className="mt-1.5 w-full border border-forest/20 px-3 py-2.5 text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          className="cursor-pointer bg-forest px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-forest-dark"
        >
          Lưu thông tin tài khoản VietQR
        </button>
      </form>

      {/* Buffet Ticket Types Pricing */}
      <div className="max-w-2xl space-y-4 border border-forest/15 bg-white p-6 text-ink sm:p-8">
        <h2 className="font-serif text-xl font-semibold">
          Cấu hình Giá vé Buffet (VNĐ)
        </h2>
        {ticketTypes.length === 0 ? (
          <p className="text-sm text-muted">
            Chưa có loại vé nào trong bảng <code>buffet_ticket_types</code>.
          </p>
        ) : (
          <div className="space-y-4">
            {ticketTypes.map((tt) => (
              <form
                key={tt.id}
                action={updateBuffetTicketTypeAction}
                className="flex flex-wrap items-end gap-4 border border-forest/10 bg-ivory/40 p-4"
              >
                <input type="hidden" name="id" value={tt.id} />
                <div className="min-w-[160px] flex-1">
                  <p className="font-mono text-xs font-bold text-forest">
                    {tt.code}
                  </p>
                  <p className="text-sm font-semibold">{tt.name}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase">
                    Đơn giá (VNĐ)
                  </label>
                  <input
                    name="priceVnd"
                    type="number"
                    min={0}
                    step={1000}
                    defaultValue={tt.price_vnd}
                    className="mt-1 w-36 border border-forest/20 bg-white px-3 py-1.5 text-sm"
                  />
                </div>
                <label className="flex cursor-pointer items-center gap-1.5 text-xs">
                  <input
                    type="checkbox"
                    name="isPriceConfirmed"
                    defaultChecked={tt.is_price_confirmed}
                    className="h-4 w-4 accent-forest"
                  />
                  <span>Đã chốt giá</span>
                </label>
                <label className="flex cursor-pointer items-center gap-1.5 text-xs">
                  <input
                    type="checkbox"
                    name="isActive"
                    defaultChecked={tt.is_active}
                    className="h-4 w-4 accent-forest"
                  />
                  <span>Đang bán</span>
                </label>
                <button
                  type="submit"
                  className="cursor-pointer bg-forest px-4 py-2 text-xs font-semibold text-white"
                >
                  Cập nhật
                </button>
              </form>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
