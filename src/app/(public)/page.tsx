import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  ShieldAlert,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import {
  EVENT_STATS,
  EVENT_STORY,
  EXHIBITOR_CATEGORIES,
  FEATURED_ACTIVITIES,
  NEWS_ARTICLES,
} from "@/data/event-content";
import { HeroSection } from "@/components/hero/HeroSection";
import { Badge } from "@/components/ui/Badge";
import { ScheduleInteractive } from "@/components/sections/ScheduleInteractive";
import { GallerySection } from "@/components/sections/GallerySection";
import { HomeBuffetHighlight } from "@/components/sections/HomeBuffetHighlight";
import { MascotShowcaseSection } from "@/components/sections/MascotShowcaseSection";
import { OfficialPublicationsSection } from "@/components/sections/OfficialPublicationsSection";
import { FestivalSeal, LotusDivider } from "@/components/ui/HeritageOrnament";
import { getScheduleDays } from "@/lib/data/event-queries";
import { buildFestivalEventJsonLd } from "@/lib/seo/structured-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const scheduleDays = await getScheduleDays();
  const firstFourActivities = FEATURED_ACTIVITIES.slice(0, 4);
  const festivalJsonLd = buildFestivalEventJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(festivalJsonLd) }}
      />
      {/* 2. Hero Section */}
      <HeroSection />

      {/* 3. Event Statistics */}
      <section
        aria-label="Thông số nổi bật"
        className="border-b border-border-green bg-cream py-12"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {EVENT_STATS.map((stat) => (
            <div
              key={stat.unit}
              className="border-l-4 border-gold pl-5"
            >
              <p className="font-serif text-4xl font-bold text-heading sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.12em] text-ink">
                {stat.unit}
              </p>
              <p className="mt-1 text-xs text-muted">{stat.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3.5 Event Highlights — 3 Themes */}
      <section className="border-b border-border-green bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
                Hành trình trải nghiệm 3 ngày
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
                Gieo Mầm — Lan Tỏa — Kết Nối
              </h2>
            </div>
            <Link
              href="/lich-trinh"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-heading hover:text-forest-hover"
            >
              Xem toàn bộ lịch trình
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {scheduleDays.map((day) => (
              <div
                key={day.dateKey}
                className="flex flex-col justify-between rounded-2xl border border-border-gold bg-white p-7 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-full border border-border-gold bg-gold-soft px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-forest-dark">
                    {day.dateLabel}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-bold text-heading">
                    {day.themeTitle}
                  </h3>
                  <p className="mt-2 text-sm italic text-muted">
                    {day.themeSubtitle}
                  </p>
                  <p className="mt-4 text-xs text-muted">
                    {day.slots.length} hạng mục hoạt động trong ngày
                  </p>
                </div>
                <div className="mt-6 border-t border-border-green pt-4">
                  <Link
                    href="/lich-trinh"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-heading hover:text-forest-hover"
                  >
                    Xem lịch trình
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3.8 Venue Section — KHÔNG GIAN HỘI CHỢ */}
      <section className="border-b border-border-green bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
              Địa điểm & Mặt bằng tổ chức
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
              KHÔNG GIAN HỘI CHỢ
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink">
              Tổ chức tại <strong>Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới</strong>.
              Khu vực hội chợ mở cửa tự do cho khách tham quan với quy mô{" "}
              <strong>30 gian hàng</strong> ẩm thực thuần chay, OCOP và sản phẩm
              xanh (tiêu chuẩn 3 × 3 m), khu bảo vệ và khu sơ chế tách biệt.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/so-do-gian-hang"
                className="btn-secondary-green inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-[0.12em]"
              >
                Xem sơ đồ
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/exhibitors"
                className="inline-flex items-center gap-2 rounded-[10px] border border-forest/35 bg-cream px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-heading transition-colors hover:bg-surface-green"
              >
                Khám phá gian hàng
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border-green bg-surface-green p-6 text-sm text-ink shadow-xs">
              <p className="font-serif text-xl font-bold text-heading">
                Quy chuẩn khu vực hội chợ
              </p>
              <ul className="mt-4 space-y-2.5 text-xs text-ink/85">
                <li>• Cổng vào chính & các cụm gian hàng 3 × 3 m</li>
                <li>• Khu ẩm thực thuần chay, OCOP & đặc sản Quảng Trị</li>
                <li>• Khu vực Bảo vệ & Khu Sơ chế tách biệt an toàn</li>
                <li>• Lối đi bộ trung tâm & bồn cây xanh thoáng mát</li>
                <li>• Quét QR tại từng gian để xem thông tin chi tiết</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Introduction and Event Story */}
      <section id="gioi-thieu" className="bg-cream-gradient py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4">
              <FestivalSeal label="GENKAN" sub="2027" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
                {EVENT_STORY.eyebrow}
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-heading sm:text-4xl lg:text-5xl">
              {EVENT_STORY.title}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/90">
              {EVENT_STORY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border-green pt-6 text-sm">
              <span className="font-bold text-heading">
                Đơn vị tổ chức: {SITE_CONFIG.organizer}
              </span>
              <span className="text-muted">•</span>
              <span className="font-medium text-muted">{SITE_CONFIG.admission}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-2 border-border-gold bg-surface-green shadow-md">
              <Image
                src="/images/story-quang-tri.jpg"
                alt="Không gian Văn hóa & Ẩm thực Thuần chay — Quảng Trị 2027"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Activities */}
      <section className="border-t border-border-green bg-surface-green py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LotusDivider className="mb-10" />
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
                Chương trình theo Hành trình 3 ngày
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold text-heading sm:text-4xl lg:text-5xl">
                Dấu ấn văn hóa, ẩm thực & cộng đồng
              </h2>
            </div>
            <Link
              href="/activities"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-heading hover:text-forest-hover"
            >
              Xem tất cả hoạt động
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-14 space-y-12">
            {firstFourActivities.map((activity, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={activity.slug}
                  className="grid items-center gap-8 rounded-2xl border border-border-green bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12 lg:gap-12"
                >
                  <div
                    className={
                      reversed ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"
                    }
                  >
                    <div className="relative aspect-[16/11] overflow-hidden rounded-xl border border-border-gold bg-cream">
                      <Image
                        src={activity.imageSrc}
                        alt={activity.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={
                      reversed ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"
                    }
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-lg bg-gold-soft px-2.5 py-0.5 font-serif text-2xl font-bold text-forest-dark">
                        {activity.number}
                      </span>
                      {activity.isTentative && (
                        <Badge variant="tentative">Thông tin dự kiến</Badge>
                      )}
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-bold text-heading sm:text-3xl">
                      {activity.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-sage">
                      {activity.subtitle}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-forest" />
                        {activity.timeLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-forest" />
                        {activity.locationLabel}
                      </span>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-ink sm:text-base">
                      {activity.summary}
                    </p>

                    {activity.tentativeNote && (
                      <p className="mt-4 rounded-r-lg border-l-4 border-gold bg-cream px-4 py-2.5 text-xs leading-relaxed text-muted">
                        {activity.tentativeNote}
                      </p>
                    )}

                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        href={`/activities/${activity.slug}`}
                        className="btn-secondary-green inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.12em]"
                      >
                        Tìm hiểu thêm
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      {activity.ctaHref && activity.ctaLabel && (
                        <Link
                          href={activity.ctaHref}
                          className="inline-flex items-center gap-2 rounded-[10px] border border-forest/35 bg-cream px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-heading transition-colors hover:bg-surface-green"
                        >
                          {activity.ctaLabel}
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Dedicated 40-Dish Vegan Buffet Highlight (Forest Green Background + Official Pricing Poster) */}
      <HomeBuffetHighlight />

      {/* 7. Three-Day Interactive Event Schedule */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
              Lịch trình tổng thể
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-heading sm:text-4xl">
              Ba ngày lễ hội: Gieo Mầm — Lan Tỏa — Kết Nối
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Lịch trình có thể được điều chỉnh theo thông báo của Ban Tổ chức
              và được đồng bộ trực tiếp từ hệ thống quản trị.
            </p>
          </div>

          <div className="mt-10">
            <ScheduleInteractive days={scheduleDays} />
          </div>
        </div>
      </section>

      {/* 8. Lộc Lọc Mascot Section */}
      <MascotShowcaseSection />

      {/* 9. Exhibitors and Product Showcase */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
                Không gian giao thương xanh
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold text-heading sm:text-4xl">
                Gian hàng Ẩm thực Thuần chay & Sản phẩm Xanh
              </h2>
            </div>
            <Link
              href="/exhibitors"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-heading hover:text-forest-hover"
            >
              Danh bạ gian hàng
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {EXHIBITOR_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="flex flex-col justify-between rounded-2xl border border-border-gold bg-cream p-7 shadow-xs transition-shadow hover:shadow-md"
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
                    href={SITE_CONFIG.ctaLinks.exhibitor.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-heading hover:text-forest-hover"
                  >
                    Đăng ký tham gia
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Sponsors and Partners */}
      <section className="border-t border-border-green bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border-green bg-white p-8 shadow-xs sm:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-sage">
                  <ShieldAlert className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                  <span>Đơn vị tổ chức & Đồng hành</span>
                </div>
                <h2 className="mt-2 font-serif text-2xl font-bold text-heading sm:text-3xl">
                  Đơn vị tổ chức: {SITE_CONFIG.organizer}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Danh sách các cơ quan phối hợp, nhà tài trợ và đối tác truyền
                  thông chính thức sẽ chỉ được công bố tại đây sau khi có văn bản
                  xác nhận từ Ban Tổ chức.
                </p>
              </div>
              <Link
                href="/contact"
                className="btn-secondary-green shrink-0 px-6 py-3 text-center text-xs uppercase tracking-[0.12em]"
              >
                Liên hệ hợp tác & Tài trợ
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11. News and Updates */}
      <section className="border-t border-border-green bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
                Bản tin sự kiện
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
                Tin tức & Cập nhật mới nhất
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-heading hover:text-forest-hover"
            >
              Tất cả tin tức
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {NEWS_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-2xl border border-border-green bg-cream p-6 shadow-xs transition-all hover:border-sage/45 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                    <span className="text-sage">{article.category}</span>
                    <span>{article.publishedAt}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-bold leading-snug text-heading">
                    <Link
                      href={`/news/${article.slug}`}
                      className="hover:text-forest-hover"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-5 border-t border-border-green pt-4">
                  <Link
                    href={`/news/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-heading hover:text-forest-hover"
                  >
                    Đọc tiếp
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11.5 Official Festival Publications (04 Official Posters & Sample Tickets) */}
      <section className="border-t border-border-green bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
                Bộ tư liệu Ban Tổ chức công bố
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
                Ấn phẩm chính thức của lễ hội
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-heading hover:text-forest-hover"
            >
              Xem chi tiết & thư viện ảnh
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <OfficialPublicationsSection />
        </div>
      </section>

      {/* 12. Photo Gallery */}
      <section className="border-t border-border-green bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
                Khoảnh khắc lễ hội
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
                Thư viện hình ảnh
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

          <div className="mt-10">
            <GallerySection limit={6} />
          </div>
        </div>
      </section>

      {/* 13 & 14. Location, Google Maps & Contact Information */}
      <section className="border-t border-border-green bg-surface-green py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-border-gold bg-gold-soft px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-forest-dark">
              Địa điểm tổ chức chính thức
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

            <div className="mt-6">
              <a
                href={SITE_CONFIG.venue.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-green inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.12em]"
              >
                Mở trên Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] rounded-2xl border-2 border-border-gold bg-white p-3 shadow-xs">
              <iframe
                title="Bản đồ Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới"
                src="https://www.google.com/maps?q=B%E1%BA%A3o+t%C3%A0ng+Qu%E1%BA%A3ng+Tr%E1%BB%8B,+08+H%C3%B9ng+V%C6%B0%C6%A1ng,+%C4%90%E1%BB%93ng+H%E1%BB%9Bi&output=embed"
                className="h-full min-h-[280px] w-full rounded-xl border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 15. Final Registration CTA Section */}
      <section className="bg-brand-gradient py-20 text-center text-ivory">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-serif text-xl italic text-gold-light">
            &ldquo;{SITE_CONFIG.closingMessage}&rdquo;
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-4xl lg:text-5xl">
            Đồng hành cùng Vegan Food Fair 2027
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ivory/90 sm:text-base">
            Hội chợ vào cửa tự do suốt 03 ngày tại Bảo tàng Quảng Trị – 08 Hùng
            Vương, Đồng Hới. Đặt vé Đại tiệc Buffet Thuần chay 40 món (129.000
            VNĐ/Người lớn, 59.000 VNĐ/Trẻ em) hoặc đăng ký gian hàng xanh ngay.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row sm:flex-wrap">
            <Link
              href={SITE_CONFIG.ctaLinks.buffet.href}
              className="btn-primary-gold px-7 py-4 text-xs uppercase tracking-[0.14em]"
            >
              {SITE_CONFIG.ctaLinks.buffet.label}
            </Link>
            <Link
              href={SITE_CONFIG.ctaLinks.buffetMenu.href}
              className="rounded-[10px] border border-gold/65 bg-forest-dark/65 px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-gold hover:bg-forest"
            >
              {SITE_CONFIG.ctaLinks.buffetMenu.label}
            </Link>
            <Link
              href={SITE_CONFIG.ctaLinks.exhibitor.href}
              className="rounded-[10px] border border-ivory/45 px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              {SITE_CONFIG.ctaLinks.exhibitor.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
