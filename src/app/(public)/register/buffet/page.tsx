import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, MapPin, Search, Utensils } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { BuffetOrderForm } from "@/components/forms/BuffetOrderForm";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { normalizePaymentConfig } from "@/lib/payments/vietqr";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Đăng ký mua vé Buffet Thuần chay 40 món",
  description:
    "Đặt vé Đại tiệc Buffet Thuần chay 40 món (399.000 VNĐ/người) tối 02/01/2027 tại Vegan Food Fair 2027. Thanh toán VietQR và nhận vé QR.",
};

const BUFFET_GROUPS = [
  {
    name: "Khai vị & Gỏi thanh mát",
    desc: "Gỏi cuốn ngũ sắc, nộm hoa chuối, súp sen nấm đông cô, bánh lọc thuần chay Quảng Trị.",
  },
  {
    name: "Món chính & Đặc sản bản địa",
    desc: "Cơm sen lá dứa, đậu hũ non sốt nấm truffle chay, chả giò trái cây, các món kho tộ truyền thống.",
  },
  {
    name: "Lẩu & Nướng thực vật",
    desc: "Lẩu nấm thảo mộc ấm áp, xiên nướng rau củ sốt mè rang, bún riêu chay thanh ngọt.",
  },
  {
    name: "Chè & Tráng miệng thuần chay",
    desc: "Chè hạt sen long nhãn, bánh da lợn lá dứa, trái cây theo mùa và trà thảo mộc.",
  },
];

export default async function RegisterBuffetPage() {
  let isOpen = true;
  let adultPriceVnd = 399000;
  let adultActive = true;
  let childPriceVnd = 0;
  let childActive = false;
  let remainingSeats: number | null = 400;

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

    if (settings) {
      isOpen = Boolean(
        settings.buffet_reg_open && settings.show_buffet_prices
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
      } else {
        remainingSeats = null;
      }
    }

    const adult = types?.find((t) => t.code === "ADULT");
    if (adult) {
      adultPriceVnd = adult.price_vnd;
      adultActive = Boolean(adult.is_active && adult.is_price_confirmed);
    }
    const child = types?.find((t) => t.code === "CHILD");
    if (child) {
      childPriceVnd = child.price_vnd;
      childActive = Boolean(child.is_active && child.is_price_confirmed);
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="02/01/2027 • 16:00 – 20:00 (Lễ bế mạc & Đại tiệc Buffet)"
        title="Đại tiệc Buffet Thuần chay 40 món"
        description="Hoạt động ẩm thực diễn ra trong khung chương trình Lễ bế mạc & Đại tiệc Buffet (16:00 – 20:00 ngày 02/01/2027). Vé đăng ký riêng."
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Menu Showcase & Event Details */}
          <div className="space-y-6 lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden border border-forest/15 bg-forest-dark">
              <Image
                src="/images/activity-05-buffet-40-mon.jpg"
                alt="Đại tiệc Buffet Thuần chay 40 món"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="border border-forest/15 bg-white p-6">
              <div className="flex flex-wrap gap-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <Calendar className="h-3.5 w-3.5 text-forest" />
                  02/01/2027
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <Clock className="h-3.5 w-3.5 text-forest" />
                  16h00 – 20h00
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <MapPin className="h-3.5 w-3.5 text-forest" />
                  Bảo tàng Quảng Trị (Dự kiến)
                </span>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                <Utensils className="h-4 w-4" />
                <span>4 Nhóm thực đơn 40 món dự kiến</span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {BUFFET_GROUPS.map((g) => (
                  <div
                    key={g.name}
                    className="border border-forest/10 bg-ivory/60 p-3.5"
                  >
                    <p className="font-serif text-base font-semibold text-ink">
                      {g.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {g.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 border-t border-forest/10 pt-4">
                <Link
                  href="/tickets/lookup"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest hover:underline"
                >
                  <Search className="h-3.5 w-3.5" />
                  Đã đặt vé? Tra cứu & tải vé điện tử QR tại đây →
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Smart Order Form */}
          <div className="lg:col-span-6">
            <BuffetOrderForm
              isOpen={isOpen}
              adultPriceVnd={adultPriceVnd}
              adultActive={adultActive}
              childPriceVnd={childPriceVnd}
              childActive={childActive}
              remainingSeats={remainingSeats}
            />
          </div>
        </div>
      </section>
    </>
  );
}
