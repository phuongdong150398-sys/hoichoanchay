import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Info, MapPin } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { InteractiveBoothMap } from "@/components/booths/InteractiveBoothMap";
import { getBooths } from "@/lib/data/event-queries";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sơ đồ mặt bằng Hội chợ Ẩm thực Thuần chay 2027",
  description:
    "Sơ đồ mặt bằng Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027 tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới: Cổng đường Quang Trung, quầy bán vé, sân khấu 8m × 5m, gian hàng 3m × 3m, khu sơ chế 10m × 10m.",
  alternates: {
    canonical: "/so-do-hoi-cho",
  },
};

const CONFIRMED_ZONES = [
  { name: "Gian hàng tiêu chuẩn", spec: "3m × 3m" },
  { name: "Cổng hội chợ", spec: "Phía đường Quang Trung" },
  { name: "Quầy bán vé", spec: "Đặt cạnh cổng chính" },
  { name: "Sân khấu chính", spec: "8m × 5m" },
  { name: "Khu sơ chế", spec: "10m × 10m" },
  { name: "Khu chế biến & tập kết vật tư", spec: "25m × 7m" },
  { name: "Tòa nhà trung tâm", spec: "Bảo tàng Quảng Trị" },
];

export default async function VenueMapPage() {
  const booths = await getBooths();
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || SITE_CONFIG.productionUrl;

  return (
    <>
      <PageHeader
        eyebrow={`${SITE_CONFIG.dateRangeLabel} • ${SITE_CONFIG.venue.shortAddress}`}
        title="Sơ đồ Mặt bằng Hội chợ"
        description="Các phân khu đã được xác nhận trên mặt bằng Bảo tàng Quảng Trị, hỗ trợ phóng to và xem chi tiết."
        isTentative
      />

      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {/* Confirmed Floorplan Zones */}
          <div className="rounded-2xl border border-border-gold bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-border-green pb-4 md:flex-row md:items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-sage">
                  Thông tin mặt bằng đã xác nhận
                </span>
                <h2 className="mt-1 font-serif text-2xl font-bold text-heading sm:text-3xl">
                  Các khu vực chức năng chính thức
                </h2>
              </div>
              <a
                href={SITE_CONFIG.venue.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-green inline-flex shrink-0 items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-wider"
              >
                <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                Chỉ đường Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {CONFIRMED_ZONES.map((z) => (
                <div
                  key={z.name}
                  className="rounded-xl border border-border-green bg-cream p-3.5"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-sage">
                    {z.name}
                  </p>
                  <p className="mt-1 font-serif text-lg font-bold text-heading">
                    {z.spec}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-r-xl border-l-4 border-gold bg-cream px-4 py-3 text-xs leading-relaxed text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
              <p>
                Sơ đồ tương tác bên dưới được dựng theo dữ liệu tham chiếu mặt
                bằng (hỗ trợ zoom, di chuyển và xem toàn màn hình). Ảnh sơ đồ mặt
                bằng độ phân giải cao từ{" "}
                <a
                  href="https://www.facebook.com/photo.php?fbid=1732251232248505"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-heading underline"
                >
                  Fanpage chính thức
                </a>{" "}
                đang chờ Ban Tổ chức bổ sung file gốc để hiển thị đối chiếu.
                Mốc chốt danh sách gian hàng là ngày{" "}
                <strong>{SITE_CONFIG.exhibitorCutoffLabel}</strong> — xem thêm{" "}
                <Link href="/gian-hang" className="font-semibold text-heading underline">
                  Danh sách gian hàng
                </Link>
                .
              </p>
            </div>
          </div>

          <InteractiveBoothMap
            booths={booths}
            siteUrl={siteUrl}
            allowRegistration={false}
          />
        </div>
      </section>
    </>
  );
}
