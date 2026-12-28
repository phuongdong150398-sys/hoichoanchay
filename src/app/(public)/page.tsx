import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  HeartHandshake,
  Store,
  Building2,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import {
  EVENT_STATS,
  EVENT_STORY,
  EXHIBITOR_CATEGORIES,
  FEATURED_ACTIVITIES,
} from "@/data/event-content";
import { OFFICIAL_NEWS_ARTICLES } from "@/data/news";
import { BRANDING_LOGOS } from "@/data/branding";
import { HeroSection } from "@/components/hero/HeroSection";
import { Badge } from "@/components/ui/Badge";
import { ScheduleInteractive } from "@/components/sections/ScheduleInteractive";
import { GallerySection } from "@/components/sections/GallerySection";
import { HomeBuffetHighlight } from "@/components/sections/HomeBuffetHighlight";
import { PromoOfferSection } from "@/components/promo/PromoOfferSection";
import { MascotShowcaseSection } from "@/components/sections/MascotShowcaseSection";
import { AvatarCampaignSection } from "@/components/sections/AvatarCampaignSection";
import { PressCoverageSection } from "@/components/sections/PressCoverageSection";
import { OfficialPublicationsSection } from "@/components/sections/OfficialPublicationsSection";
import { LotusDivider } from "@/components/ui/HeritageOrnament";
import { getScheduleDays } from "@/lib/data/event-queries";
import {
  buildFestivalEventJsonLd,
  buildOpeningCeremonyJsonLd,
  buildOrganizationJsonLd,
} from "@/lib/seo/structured-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const scheduleDays = await getScheduleDays();
  const festivalJsonLd = buildFestivalEventJsonLd();
  const openingCeremonyJsonLd = buildOpeningCeremonyJsonLd();
  const orgJsonLd = buildOrganizationJsonLd();
  const featuredNews = OFFICIAL_NEWS_ARTICLES.slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(festivalJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(openingCeremonyJsonLd),
        }}
      />

      {/* 3. Hero Banner */}
      <HeroSection />

      {/* 4. Thông tin nổi bật */}
      <section
        aria-label="Thông tin nổi bật"
        className="border-b border-border-green bg-cream py-12"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {EVENT_STATS.map((stat) => (
            <div key={stat.unit} className="border-l-4 border-gold pl-5">
              <p className="font-serif text-3xl font-bold text-heading sm:text-4xl lg:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-ink sm:text-sm">
                {stat.unit}
              </p>
              <p className="mt-1 text-xs text-muted">{stat.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Giới thiệu hội chợ */}
      <section id="gioi-thieu" className="bg-cream-gradient py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border-gold bg-white p-1.5 shadow-xs">
                <Image
                  src="/images/branding/logo-vegan-food-fair.png"
                  alt="Biểu tượng hoa xanh và chim hòa bình — Vegan Food Fair 2027"
                  width={48}
                  height={48}
                  className="h-11 w-11 object-contain"
                />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
                  {EVENT_STORY.eyebrow}
                </span>
                <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  GENKAN VEGAN • VEGAN FOOD FAIR 2027
                </p>
              </div>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-heading sm:text-4xl lg:text-5xl">
              {EVENT_STORY.title}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/90">
              {EVENT_STORY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border-green pt-6 text-xs sm:text-sm">
              <span className="font-bold text-heading">
                Đại diện tổ chức: {SITE_CONFIG.organizer}
              </span>
              <span className="text-muted">•</span>
              <span className="font-bold text-sage">
                Phối hợp: {SITE_CONFIG.coOrganizer}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-2 border-border-gold bg-surface-green shadow-md">
              <Image
                src="/images/story-quang-tri.jpg"
                alt="Không gian Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027 tại Bảo tàng Quảng Trị"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Sáu nhóm hoạt động trọng điểm (Desktop 3x2 grid) */}
      <section className="border-t border-border-green bg-surface-green py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LotusDivider className="mb-8" />
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
                06 nhóm hoạt động trọng điểm
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl lg:text-5xl">
                Dấu ấn văn hóa, ẩm thực & cộng đồng
              </h2>
            </div>
            <Link
              href="/activities"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-heading hover:text-forest-hover"
            >
              Xem toàn bộ hoạt động
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_ACTIVITIES.map((activity) => {
              const isRecordHighlight =
                activity.slug === "ky-luc-ban-do-viet-nam-bang-banh-loc-chay";
              return (
                <article
                  key={activity.slug}
                  className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white shadow-xs transition-shadow hover:shadow-md ${
                    isRecordHighlight
                      ? "border-border-gold md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12"
                      : "border-border-green"
                  }`}
                >
                  <div className={isRecordHighlight ? "lg:col-span-5" : ""}>
                    <div
                      className={`relative w-full overflow-hidden border-border-green bg-cream ${
                        isRecordHighlight
                          ? "aspect-[16/10] h-full border-b lg:border-r lg:border-b-0"
                          : "aspect-[16/10] border-b"
                      }`}
                    >
                      <Image
                        src={activity.imageSrc}
                        alt={activity.imageAlt}
                        fill
                        loading="lazy"
                        sizes={
                          isRecordHighlight
                            ? "(max-width: 1024px) 100vw, 42vw"
                            : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        }
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`flex flex-1 flex-col justify-between ${
                      isRecordHighlight ? "lg:col-span-7" : ""
                    }`}
                  >
                    <div className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-lg bg-gold-soft px-2.5 py-0.5 font-serif text-sm font-bold text-forest-dark">
                          Hoạt động {activity.number}
                        </span>
                        {activity.isTentative && (
                          <Badge variant="tentative">Cập nhật giờ sau</Badge>
                        )}
                      </div>
                      <h3 className="mt-3 font-serif text-xl font-bold text-heading sm:text-2xl">
                        {activity.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-sage">
                        {activity.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink">
                        {activity.summary}
                      </p>
                    </div>

                    <div className="border-t border-border-green bg-cream/60 p-5">
                      <Link
                        href={activity.ctaHref || `/activities/${activity.slug}`}
                        className={
                          activity.slug === "dai-tiec-buffet-thuan-chay-40-mon" ||
                          isRecordHighlight
                            ? "btn-primary-gold flex w-full items-center justify-center gap-2 px-4 py-2.5 text-xs uppercase tracking-wider sm:w-auto sm:inline-flex sm:px-6"
                            : "btn-secondary-green flex w-full items-center justify-center gap-2 px-4 py-2.5 text-xs uppercase tracking-wider"
                        }
                      >
                        Xem chi tiết
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Lịch trình ba ngày */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
                Lịch trình ba ngày
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
                Gieo Mầm — Lan Tỏa — Kết Nối
              </h2>
              <p className="mt-2 text-sm text-muted">
                Lễ Khai Mạc ngày 31/12/2026 từ 17h30 (điểm nhấn Nghi thức Thắp
                sáng thịnh vượng lúc 18h45) • Đại tiệc Buffet 17h00 – 20h00 ngày
                02/01/2027.
              </p>
            </div>
            <Link
              href="/lich-trinh"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-heading hover:text-forest-hover"
            >
              Xem trang lịch trình
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10">
            <ScheduleInteractive days={scheduleDays} />
          </div>
        </div>
      </section>

      {/* 8. Đại tiệc Buffet Thuần chay */}
      <HomeBuffetHighlight />

      {/* 9. Giá vé và chương trình ưu đãi (Mua 5 tặng 1) */}
      <PromoOfferSection />

      {/* 10. Sơ đồ hội chợ */}
      <section className="border-b border-border-green bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
              Mặt bằng tổ chức chính thức
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
              Sơ đồ Hội chợ tại Bảo tàng Quảng Trị
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink">
              Bố trí khoa học với Cổng hội chợ phía đường Quang Trung, Quầy bán
              vé cạnh cổng, Sân khấu chính <strong>8m × 5m</strong>, hệ thống
              gian hàng tiêu chuẩn <strong>3m × 3m</strong>, Khu sơ chế{" "}
              <strong>10m × 10m</strong> và Khu chế biến – tập kết vật tư{" "}
              <strong>25m × 7m</strong>.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/so-do-hoi-cho"
                className="btn-secondary-green inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-[0.12em]"
              >
                Xem sơ đồ hội chợ
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.venue.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[10px] border border-border-green bg-cream px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-heading hover:bg-surface-green"
              >
                Chỉ đường Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border-gold bg-surface-green p-6 text-sm text-ink shadow-xs">
              <p className="font-serif text-xl font-bold text-heading">
                Các phân khu đã xác nhận
              </p>
              <ul className="mt-4 space-y-2 text-xs text-ink/90">
                <li>• Cổng hội chợ phía đường Quang Trung & Quầy bán vé cạnh cổng</li>
                <li>• Hệ thống gian hàng tiêu chuẩn 3m × 3m</li>
                <li>• Sân khấu trung tâm kích thước 8m × 5m</li>
                <li>• Khu sơ chế 10m × 10m & Khu chế biến vật tư 25m × 7m</li>
                <li>• Tòa nhà Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Danh sách gian hàng */}
      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
                Quy mô 30 gian hàng
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
                Danh sách Gian hàng Ẩm thực xanh & OCOP
              </h2>
              <p className="mt-2 text-sm text-muted">
                Ngày chốt danh sách gian hàng theo Fanpage là{" "}
                <strong>{SITE_CONFIG.exhibitorCutoffLabel}</strong>. Website chỉ
                công bố các đơn vị đã được Ban Tổ chức xác nhận.
              </p>
            </div>
            <Link
              href="/gian-hang"
              className="btn-secondary-green inline-flex shrink-0 items-center gap-2 px-5 py-3 text-xs uppercase tracking-wider"
            >
              <Store className="h-4 w-4 text-gold" aria-hidden="true" />
              Xem danh sách gian hàng
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {EXHIBITOR_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="flex flex-col justify-between rounded-2xl border border-border-gold bg-white p-7 shadow-xs"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-sage">
                    {cat.countLabel}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-bold text-heading">
                    {cat.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-6 border-t border-border-green pt-4">
                  <Link
                    href="/gian-hang"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-heading hover:text-forest-hover"
                  >
                    Tra cứu gian hàng
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Hoạt động thiện nguyện và cộng đồng */}
      <section className="border-t border-border-green bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-sage">
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                <span>Lan tỏa yêu thương & Kết nối cộng đồng</span>
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
                Hoạt động Thiện nguyện & Cộng đồng
              </h2>
            </div>
            <div className="inline-flex items-center gap-3 self-start rounded-2xl border border-border-gold bg-cream px-4 py-2.5 shadow-xs md:self-auto">
              <Image
                src="/images/branding/logo-thien-nguyen-vegan-group.png"
                alt="Thiện Nguyện VEGAN GROUP"
                width={96}
                height={56}
                className="h-10 w-auto object-contain"
              />
              <div className="border-l border-border-green pl-3 text-xs">
                <p className="font-bold uppercase tracking-wider text-sage">
                  Đơn vị phối hợp
                </p>
                <p className="font-semibold text-heading">
                  {SITE_CONFIG.coOrganizer}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Bánh mì yêu thương & Trao lộc đầu năm",
                desc: "Hoạt động thiện nguyện sẻ chia phối hợp cùng Thiện Nguyện Vegan Group.",
                href: "/hoat-dong/banh-mi-yeu-thuong",
              },
              {
                title: "Workshop Gian bếp xanh",
                desc: "Trải nghiệm chế biến món chay và giao lưu văn hóa ẩm thực thực vật.",
                href: "/hoat-dong/gian-bep-xanh",
              },
              {
                title: "Vẽ tranh Vì Hòa Bình",
                desc: "Hoạt động hội họa cộng đồng ngày 01/01/2027 gửi gắm thông điệp hòa bình.",
                href: "/hoat-dong/ve-tranh-vi-hoa-binh",
              },
              {
                title: "Workshop Đánh thức sinh khí",
                desc: "Dinh dưỡng và vận động ngày 02/01/2027 — tham gia miễn phí cùng Yoga cộng đồng.",
                href: "/hoat-dong/danh-thuc-sinh-khi",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col justify-between rounded-2xl border border-border-green bg-cream p-6 transition-all hover:border-gold hover:shadow-md"
              >
                <div>
                  <h3 className="font-serif text-xl font-bold text-heading">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.desc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-heading">
                  Tìm hiểu thêm
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Linh vật Lộc Lọc */}
      <MascotShowcaseSection />

      {/* 13b. Thay Avatar – Lan tỏa yêu thương */}
      <AvatarCampaignSection />

      {/* 13c. Báo chí & Truyền thông */}
      <PressCoverageSection />

      {/* 14. Tin tức mới nhất */}
      <section className="border-t border-border-green bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
                Chuyên mục Tin tức chính thức
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
                Tin tức & Cập nhật mới nhất
              </h2>
            </div>
            <Link
              href="/tin-tuc"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-heading hover:text-forest-hover"
            >
              Xem tất cả 10 bài viết
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredNews.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border-green bg-cream shadow-xs transition-all hover:border-gold hover:shadow-md"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border-green bg-surface-green">
                    <Image
                      src={article.imageSrc}
                      alt={article.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                      <span className="text-sage">{article.category}</span>
                      <span>{article.publishedAt}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-bold leading-snug text-heading">
                      <Link
                        href={`/tin-tuc/${article.slug}`}
                        className="hover:text-forest-hover"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
                <div className="border-t border-border-green px-6 py-4">
                  <Link
                    href={`/tin-tuc/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-heading hover:text-forest-hover"
                  >
                    Đọc tiếp
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Thư viện hình ảnh & Ấn phẩm chính thức */}
      <section className="border-t border-border-green bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
                  Ấn phẩm chính thức & Tư liệu lễ hội
                </span>
                <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
                  Thư viện Ấn phẩm & Hình ảnh
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-heading hover:text-forest-hover"
              >
                Xem toàn bộ thư viện
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <OfficialPublicationsSection />
          </div>

          <GallerySection limit={6} />
        </div>
      </section>

      {/* 16. Đại diện tổ chức và Đơn vị phối hợp */}
      <section className="border-t border-border-green bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-sage">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>Đơn vị thực hiện sự kiện</span>
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-heading sm:text-3xl">
                Đại diện Tổ chức & Đơn vị Phối hợp
              </h2>
            </div>
            <Link
              href="/contact"
              className="btn-secondary-green shrink-0 px-6 py-3 text-center text-xs uppercase tracking-[0.12em]"
            >
              Liên hệ hợp tác & Tài trợ
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {BRANDING_LOGOS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-border-green bg-cream p-6"
              >
                <div>
                  <div className="flex h-20 items-center justify-center rounded-xl border border-border-gold bg-[#F4F0E5] p-3">
                    {item.currentActiveSrc ? (
                      <Image
                        src={item.currentActiveSrc}
                        alt={item.name}
                        width={180}
                        height={54}
                        className="max-h-14 w-auto object-contain"
                      />
                    ) : (
                      <span className="text-center font-serif text-base font-bold text-heading">
                        {item.name}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-heading">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-sage">
                    {item.role}
                  </p>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 17. Địa điểm và Liên hệ + Final CTA */}
      <section className="border-t border-border-green bg-surface-green py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-border-gold bg-gold-soft px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-forest-dark">
              Địa điểm & Liên hệ Ban Tổ chức
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-heading sm:text-4xl">
              {SITE_CONFIG.venue.name}
            </h2>
            <p className="mt-2 text-base font-semibold text-ink">
              {SITE_CONFIG.venue.address}
            </p>
            <p className="mt-2 text-xs text-muted">{SITE_CONFIG.admission}</p>

            <div className="mt-8 space-y-4 border-t border-border-green pt-6 text-sm">
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-forest" aria-hidden="true" />
                <span className="font-semibold text-ink">
                  Thời gian: {SITE_CONFIG.dateRangeLabel}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-forest" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-2 gap-y-1 font-bold">
                  <span>Hotline:</span>
                  {SITE_CONFIG.contact.hotlines.map((num, idx) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/\s+/g, "")}`}
                      className="text-heading hover:underline"
                    >
                      {num}
                      {idx === 0 ? " –" : ""}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-forest" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="font-semibold text-heading hover:underline"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/dat-ve"
                className="btn-primary-gold inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-wider"
              >
                Đặt vé Buffet
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.venue.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-green inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-wider"
              >
                Mở trên Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] rounded-2xl border-2 border-border-gold bg-white p-3 shadow-xs">
              <iframe
                title="Bản đồ Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới"
                src="https://www.google.com/maps?q=B%E1%BA%A3o+t%C3%A0ng+Qu%E1%BA%A3ng+Tr%E1%BB%8B,+08+H%C3%B9ng+V%C6%B0%C6%A1ng,+%C4%90%E1%BB%93ng+H%E1%BB%9Bi&output=embed"
                className="h-full min-h-[300px] w-full rounded-xl border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
