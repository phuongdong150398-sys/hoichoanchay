import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, MapPin, Phone, Search, Utensils } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { BuffetOrderForm } from "@/components/forms/BuffetOrderForm";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { normalizePaymentConfig } from "@/lib/payments/vietqr";
import {
  BUFFET_MENU_CATEGORIES,
  OFFICIAL_BUFFET_INFO,
} from "@/data/official-buffet";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Đăng ký mua vé Buffet Thuần chay 40 món",
  description:
    "Đặt vé Đại tiệc Buffet Thuần chay 40 món (129.000 VNĐ/Người lớn, 59.000 VNĐ/Trẻ em) từ 17h00 – 20h00 Thứ Bảy, 02/01/2027 tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới.",
};

export default async function RegisterBuffetPage() {
  let isOpen = false;
  let adultPriceVnd: number = OFFICIAL_BUFFET_INFO.adultTicket.priceVnd;
  let adultActive = false;
  let childPriceVnd: number = OFFICIAL_BUFFET_INFO.childTicket.priceVnd;
  let childActive = false;
  let remainingSeats: number | null = null;

  const admin = createSupabaseAdminClient();
  if (admin) {
    const [{ data: settings }, { data: types }, { data: activeOrders }] =
      await Promise.all([
        admin
          .from("event_settings")
          .select("buffet_reg_open, show_buffet_prices, payment_config")
          .limit(1)
          .single(),
        admin
          .from("buffet_ticket_types")
          .select("code, price_vnd, is_active, is_price_confirmed"),
        admin
          .from("buffet_orders")
          .select("id")
          .in("status", ["pending_payment", "paid"]),
      ]);

    const adult = types?.find((t) => t.code === "ADULT");
    const child = types?.find((t) => t.code === "CHILD");

    if (adult && child) {
      adultPriceVnd = adult.price_vnd;
      adultActive = Boolean(adult.is_active && adult.is_price_confirmed);
      childPriceVnd = child.price_vnd;
      childActive = Boolean(child.is_active && child.is_price_confirmed);
    }

    const dbSyncedToOfficial =
      adultPriceVnd === OFFICIAL_BUFFET_INFO.adultTicket.priceVnd &&
      childPriceVnd === OFFICIAL_BUFFET_INFO.childTicket.priceVnd &&
      adultActive &&
      childActive;

    if (settings) {
      isOpen = Boolean(
        settings.buffet_reg_open &&
          settings.show_buffet_prices &&
          dbSyncedToOfficial
      );
      const payCfg = normalizePaymentConfig(
        settings.payment_config as Record<string, unknown> | undefined
      );
      if (payCfg.buffet_max_capacity) {
        const activeIds = (activeOrders ?? []).map((o) => o.id);
        let reserved = 0;
        if (activeIds.length > 0) {
          const { data: items } = await admin
            .from("buffet_order_items")
            .select("quantity")
            .in("order_id", activeIds);
          reserved = (items ?? []).reduce((s, it) => s + (it.quantity || 0), 0);
        }
        remainingSeats = Math.max(0, payCfg.buffet_max_capacity - reserved);
      }
    }
  }

  return (
    <>
      <PageHeader
        eyebrow={`${OFFICIAL_BUFFET_INFO.timeLabel} • Vé đăng ký riêng`}
        title={OFFICIAL_BUFFET_INFO.shortTitle}
        description="Vé Người lớn 129.000 VNĐ (cao từ 1,3m trở lên) • Vé Trẻ em 59.000 VNĐ (từ đủ 3 tuổi, cao dưới 1,3m)."
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Official Pricing Poster & Menu Overview */}
          <div className="space-y-6 lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden border border-forest/15 bg-white p-2">
              <Image
                src="/images/official/official-buffet-ticket-pricing-v2.webp"
                alt="Poster thông báo giá vé Đại tiệc Buffet Thuần chay Vegan Food Fair 2027"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain"
              />
            </div>

            <div className="border border-forest/15 bg-white p-6">
              <div className="flex flex-wrap gap-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <Calendar className="h-3.5 w-3.5 text-forest" />
                  Thứ Bảy, 02/01/2027
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <Clock className="h-3.5 w-3.5 text-forest" />
                  17h00 – 20h00
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <MapPin className="h-3.5 w-3.5 text-forest" />
                  {OFFICIAL_BUFFET_INFO.venueLabel}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                <Utensils className="h-4 w-4" />
                <span>Cơ cấu nhóm món Đại tiệc Buffet</span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {BUFFET_MENU_CATEGORIES.map((g) => (
                  <div
                    key={g.id}
                    className="border border-forest/10 bg-ivory/60 p-3.5"
                  >
                    <p className="font-serif text-base font-semibold text-ink">
                      {g.label} ({g.countLabel})
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {g.items
                        .slice(0, 3)
                        .map((i) => i.name)
                        .join(", ")}
                      {g.items.length > 3 ? "..." : ""}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-4 border-t border-forest/10 pt-4">
                <Link
                  href="/buffet-thuan-chay"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest hover:underline"
                >
                  Xem toàn bộ thực đơn →
                </Link>
                <Link
                  href="/tickets/lookup"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest hover:underline"
                >
                  <Search className="h-3.5 w-3.5" />
                  Tra cứu vé QR →
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Order Form OR Hotline Booking */}
          <div className="lg:col-span-6">
            {isOpen ? (
              <BuffetOrderForm
                isOpen={isOpen}
                adultPriceVnd={adultPriceVnd}
                adultActive={adultActive}
                childPriceVnd={childPriceVnd}
                childActive={childActive}
                remainingSeats={remainingSeats}
              />
            ) : (
              <div className="space-y-5 border border-forest/15 bg-white p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  Đặt vé Buffet qua Hotline & Bộ tính giá
                </h2>
                <p className="text-sm leading-relaxed text-muted">
                  Giá vé chính thức: Người lớn{" "}
                  <strong className="text-forest">129.000 VNĐ</strong> (cao từ
                  1,3m trở lên), Trẻ em{" "}
                  <strong className="text-forest">59.000 VNĐ</strong> (từ đủ 3
                  tuổi, cao dưới 1,3m). Vui lòng sử dụng công cụ tính tổng tiền
                  tại trang Đặt vé hoặc gọi trực tiếp hotline hỗ trợ:
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/dat-ve"
                    className="bg-forest px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-forest-dark"
                  >
                    Mở trang Giá vé & Tính tổng tiền
                  </Link>
                  {SITE_CONFIG.contact.hotlines.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-2 border border-forest/30 px-4 py-3 text-xs font-bold text-forest hover:bg-ivory"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      {num}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
