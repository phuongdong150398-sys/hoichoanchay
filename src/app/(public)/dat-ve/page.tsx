import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, Search, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { TicketPricingAndCalculator } from "@/components/buffet/TicketPricingAndCalculator";
import { BuffetOrderForm } from "@/components/forms/BuffetOrderForm";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { normalizePaymentConfig } from "@/lib/payments/vietqr";
import { OFFICIAL_BUFFET_INFO } from "@/data/official-buffet";
import { SITE_CONFIG } from "@/config/site";
import { PromoOfferSection } from "@/components/promo/PromoOfferSection";
import { buildBuffetEventJsonLd } from "@/lib/seo/structured-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Giá vé & Đặt vé Đại tiệc Buffet Thuần chay 40 món",
  description:
    "Đặt vé Đại tiệc Buffet Thuần chay 40 món — Vegan Food Fair 2027 (17h00 – 20h00, Thứ Bảy, 02/01/2027 tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới). Vé Người lớn 129.000 VNĐ, Vé Trẻ em 59.000 VNĐ.",
  keywords: [
    "Đặt vé Buffet chay Đồng Hới",
    "Giá vé Vegan Food Fair 2027",
    "Buffet Thuần chay 40 món",
    "Genkan Vegan",
  ],
  alternates: {
    canonical: "/dat-ve",
  },
  openGraph: {
    title: "Giá vé Đại tiệc Buffet Thuần chay 40 món — Vegan Food Fair 2027",
    description:
      "Vé Người lớn 129.000 VNĐ (từ 1,3m) • Vé Trẻ em 59.000 VNĐ (từ đủ 3 tuổi, dưới 1,3m). Hotline: 0989 631 186 – 0773 665 656.",
    images: [
      {
        url: "/images/official/official-buffet-ticket-pricing-v2.webp",
        width: 684,
        height: 1024,
        alt: "Poster thông báo giá vé Đại tiệc Buffet Thuần chay Vegan Food Fair 2027",
      },
    ],
  },
};

export default async function TicketBookingPage() {
  const jsonLd = buildBuffetEventJsonLd();

  let isOpen = false;
  let adultPriceVnd: number = OFFICIAL_BUFFET_INFO.adultTicket.priceVnd;
  let adultActive = false;
  let childPriceVnd: number = OFFICIAL_BUFFET_INFO.childTicket.priceVnd;
  let childActive = false;
  let remainingSeats: number | null = null;
  let dbSyncedToOfficial = false;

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

      dbSyncedToOfficial =
        adultPriceVnd === OFFICIAL_BUFFET_INFO.adultTicket.priceVnd &&
        childPriceVnd === OFFICIAL_BUFFET_INFO.childTicket.priceVnd &&
        adultActive &&
        childActive;
    }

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        eyebrow={`${OFFICIAL_BUFFET_INFO.timeLabel} • ${OFFICIAL_BUFFET_INFO.venueLabel}`}
        title="Giá vé & Đặt vé Đại tiệc Buffet hơn 40 món"
        description="Hội chợ vào cửa tự do; Đại tiệc Buffet Thuần chay hơn 40 món áp dụng vé Người lớn 129.000 VNĐ và vé Trẻ em 59.000 VNĐ."
      />

      <PromoOfferSection />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          <TicketPricingAndCalculator />

          {/* Integrated Online Order System OR Direct Hotline Guidance */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-border-gold rounded-2xl bg-white p-6 shadow-xs sm:p-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-sage">
                  <Sparkles className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                  <span>Đồng hành cùng linh vật Lộc Lọc</span>
                </div>
                <h2 className="mt-2 font-serif text-2xl font-bold text-heading">
                  Thông tin hỗ trợ & Check-in vé Buffet
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Khi nhận vé hoặc tham gia check-in tại Bảo tàng Quảng Trị – 08
                  Hùng Vương, Đồng Hới, vui lòng xuất trình vé hợp lệ tương ứng
                  với từng khách (mỗi vé dành cho 01 khách).
                </p>

                <div className="mt-5 space-y-2 border-t border-border-green pt-5 text-sm">
                  <p className="font-bold text-heading">
                    Hotline đặt vé trực tiếp:
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {SITE_CONFIG.contact.hotlines.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num.replace(/\s+/g, "")}`}
                        className="btn-secondary-green inline-flex items-center gap-1.5 px-3.5 py-2 text-xs"
                      >
                        <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        {num}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-4 border-t border-border-green pt-5 text-xs font-bold uppercase tracking-wider">
                  <Link
                    href="/tickets/lookup"
                    className="inline-flex items-center gap-1.5 text-heading hover:underline"
                  >
                    <Search className="h-3.5 w-3.5" aria-hidden="true" />
                    Tra cứu vé điện tử QR
                  </Link>
                  <Link
                    href="/buffet-thuan-chay"
                    className="inline-flex items-center gap-1.5 text-sage hover:underline"
                  >
                    Xem thực đơn Buffet
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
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
                <div className="rounded-2xl border-2 border-border-gold bg-white p-6 shadow-xs sm:p-8">
                  <h2 className="font-serif text-2xl font-bold text-heading">
                    Đặt vé qua Hotline Ban Tổ chức
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink">
                    Quý khách vui lòng sử dụng bảng tính tổng tiền phía trên để
                    dự trù số lượng vé Người lớn (
                    <strong className="text-price">129.000 VNĐ</strong>) và vé
                    Trẻ em (<strong className="text-price">59.000 VNĐ</strong>),
                    sau đó liên hệ trực tiếp Ban Tổ chức qua hotline để được xác
                    nhận và giữ vé.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {SITE_CONFIG.contact.hotlines.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num.replace(/\s+/g, "")}`}
                        className="btn-primary-gold inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-wider"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        Gọi đặt vé: {num}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
