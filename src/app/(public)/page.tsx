import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Sparkles,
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
import { FestivalSeal, LotusDivider } from "@/components/ui/HeritageOrnament";
import { getScheduleDays } from "@/lib/data/event-queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const scheduleDays = await getScheduleDays();
  const firstFourActivities = FEATURED_ACTIVITIES.slice(0, 4);
  const buffetActivity = FEATURED_ACTIVITIES[4];

  return (
    <>
      {/* 2. Hero Section */}
      <HeroSection />

      {/* 3. Event Statistics */}
      <section
        aria-label="Thông số nổi bật"
        className="border-b border-forest/10 bg-white py-12"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {EVENT_STATS.map((stat) => (
            <div
              key={stat.unit}
              className="border-l-2 border-gold pl-5"
            >
              <p className="font-serif text-4xl font-semibold text-forest sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-ink">
                {stat.unit}
              </p>
              <p className="mt-1 text-xs text-muted">{stat.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3.5 Event Highlights — 3 Themes */}
      <section className="border-b border-forest/10 bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
                Hành trình trải nghiệm 3 ngày
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                Gieo Mầm — Lan Tỏa — Kết Nối
              </h2>
            </div>
            <Link
              href="/lich-trinh"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-gold-dark"
            >
              Xem toàn bộ lịch trình
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {scheduleDays.map((day) => (
              <div
                key={day.dateKey}
                className="flex flex-col justify-between border border-forest/15 bg-white p-7"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    {day.dateLabel}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-forest">
                    {day.themeTitle}
                  </h3>
                  <p className="mt-2 text-sm italic text-muted">
                    {day.themeSubtitle}
                  </p>
                  <p className="mt-4 text-xs text-muted">
                    {day.slots.length} khung hoạt động chính thức & giao lưu
                  </p>
                </div>
                <div className="mt-6 border-t border-forest/10 pt-4">
                  <Link
                    href="/lich-trinh"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:text-gold-dark"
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
      <section className="border-b border-forest/10 bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
              Địa điểm & Mặt bằng tổ chức
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              KHÔNG GIAN HỘI CHỢ
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Tổ chức tại <strong>Khu vực Bảo tàng Quảng Trị, đường Quang Trung</strong>.
              Mặt bằng bố trí cổng chào chính phía đường Quang Trung, các cụm
              gian hàng tiêu chuẩn <strong>3 × 3 m</strong> (Nhóm A và Nhóm B),
              khu bảo vệ, khu sơ chế ẩm thực riêng biệt cùng hệ thống cây xanh và
              lối đi bộ thoáng rộng.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/so-do-gian-hang"
                className="inline-flex items-center gap-2 bg-forest px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-forest-dark"
              >
                Xem sơ đồ
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/exhibitors"
                className="inline-flex items-center gap-2 border border-forest/30 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-forest hover:bg-ivory"
              >
                Khám phá gian hàng
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="border border-forest/15 bg-ivory p-6 text-sm text-ink">
              <p className="font-serif text-xl font-semibold text-forest">
                Quy chuẩn khu vực hội chợ
              </p>
              <ul className="mt-4 space-y-2.5 text-xs text-muted">
                <li>• Cổng vào chính tiếp giáp đường Quang Trung</li>
                <li>• Gian hàng tiêu chuẩn: 3 × 3 m (Nhóm A & Nhóm B)</li>
                <li>• Khu vực Bảo vệ & Khu Sơ chế tách biệt an toàn</li>
                <li>• Lối đi bộ trung tâm & bồn cây xanh thoáng mát</li>
                <li>• Quét QR tại từng gian để xem thông tin chi tiết</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Introduction and Event Story */}
      <section id="gioi-thieu" className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4">
              <FestivalSeal label="GENKAN" sub="2027" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
                {EVENT_STORY.eyebrow}
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl">
              {EVENT_STORY.title}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              {EVENT_STORY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-forest/15 pt-6 text-sm">
              <span className="font-semibold text-forest">
                Đơn vị tổ chức: {SITE_CONFIG.organizer}
              </span>
              <span className="text-muted">•</span>
              <span className="text-muted">{SITE_CONFIG.admission}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden border border-forest/15 bg-beige">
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

      {/* 5. Five Featured Activities (1-4 alternating editorial, 5 in dedicated Forest Green highlight) */}
      <section className="border-t border-forest/10 bg-beige/45 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LotusDivider className="mb-10" />
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
                05 Hoạt động trọng điểm
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
                Dấu ấn văn hóa, ẩm thực & cộng đồng
              </h2>
            </div>
            <Link
              href="/activities"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-gold-dark"
            >
              Xem tất cả hoạt động
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-14 space-y-16">
            {firstFourActivities.map((activity, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={activity.slug}
                  className="grid items-center gap-8 border border-forest/12 bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-12"
                >
                  <div
                    className={
                      reversed ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"
                    }
                  >
                    <div className="relative aspect-[16/11] overflow-hidden border border-forest/15 bg-beige">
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
                      <span className="font-serif text-3xl font-semibold text-gold-dark">
                        {activity.number}
                      </span>
                      {activity.isTentative && (
                        <Badge variant="tentative">Thông tin dự kiến</Badge>
                      )}
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                      {activity.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-sage">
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

                    <p className="mt-5 text-sm leading-relaxed text-ink/85 sm:text-base">
                      {activity.summary}
                    </p>

                    {activity.tentativeNote && (
                      <p className="mt-4 border-l-2 border-gold bg-ivory px-4 py-2.5 text-xs leading-relaxed text-muted">
                        {activity.tentativeNote}
                      </p>
                    )}

                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        href={`/activities/${activity.slug}`}
                        className="inline-flex items-center gap-2 bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-forest-dark"
                      >
                        Tìm hiểu thêm
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      {activity.ctaHref && activity.ctaLabel && (
                        <Link
                          href={activity.ctaHref}
                          className="inline-flex items-center gap-2 border border-forest/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-beige"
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

      {/* 6. Dedicated 40-Dish Vegan Buffet Highlight (Forest Green Background) */}
      {buffetActivity && (
        <section className="bg-forest py-20 text-ivory sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 border border-gold/50 bg-forest-dark/60 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tiêu điểm 05 • {buffetActivity.timeLabel}</span>
              </div>

              <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                Đại tiệc Buffet Thuần chay 40 món
              </h2>
              <p className="mt-3 font-serif text-xl italic text-gold">
                Hương vị xanh – Lan tỏa yêu thương
              </p>

              <p className="mt-6 text-base leading-relaxed text-ivory/85">
                {buffetActivity.summary}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ivory/75">
                {buffetActivity.description}
              </p>

              <div className="mt-6 border border-gold/40 bg-forest-dark/60 p-5 text-xs leading-relaxed text-ivory/90">
                <p className="text-base font-semibold text-gold">
                  Giá vé chính thức: 399.000 VNĐ / người
                </p>
                <p className="mt-1.5">
                  Đặt vé trực tuyến và thanh toán nhanh qua mã VietQR (MB Bank).
                  Mỗi vé đã đối soát được cấp mã QR riêng biệt và có thể tra cứu
                  lại bất cứ lúc nào.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={SITE_CONFIG.ctaLinks.buffet.href}
                  className="inline-flex items-center gap-2.5 bg-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.15em] text-ink transition-colors hover:bg-white"
                >
                  {SITE_CONFIG.ctaLinks.buffet.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={`/activities/${buffetActivity.slug}`}
                  className="inline-flex items-center gap-2 border border-ivory/40 px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-white/10"
                >
                  Chi tiết thực đơn dự kiến
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-gold/30 bg-forest-dark">
                <Image
                  src={buffetActivity.imageSrc}
                  alt={buffetActivity.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. Three-Day Interactive Event Schedule */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
              Lịch trình tổng thể
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Ba ngày lễ hội: Gieo mầm — Kết nối — Lan tỏa
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Các khung giờ và hoạt động hiện đang ở trạng thái dự kiến và có
              thể được Ban Tổ chức cập nhật trực tiếp từ hệ thống quản trị.
            </p>
          </div>

          <div className="mt-10">
            <ScheduleInteractive days={scheduleDays} />
          </div>
        </div>
      </section>

      {/* 8. Lộc Lọc Mascot Section */}
      <section className="border-y border-forest/10 bg-beige/60 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="relative aspect-square overflow-hidden border border-forest/15 bg-ivory">
              <Image
                src="/images/mascot-loc-loc.png"
                alt="Linh vật Lộc Lọc — Chiếc bánh nhỏ, khát vọng xanh"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-contain p-4"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <Badge variant="tentative">Nhận diện lễ hội</Badge>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Check-in cùng linh vật Lộc Lọc
            </h2>
            <p className="mt-2 font-serif text-lg italic text-forest">
              &ldquo;Chiếc bánh nhỏ, khát vọng xanh&rdquo;
            </p>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Lấy cảm hứng từ chiếc bánh bột lọc truyền thống của quê hương
              Quảng Trị, linh vật Lộc Lọc đồng hành cùng khách tham quan trong
              các hoạt động văn nghệ, trải nghiệm cộng đồng và khu vực chụp ảnh
              lưu niệm suốt 03 ngày hội chợ.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Exhibitors and Product Showcase */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
                Không gian giao thương xanh
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                30 Gian hàng Ẩm thực Thuần chay & Sản phẩm Xanh
              </h2>
            </div>
            <Link
              href="/exhibitors"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-gold-dark"
            >
              Danh bạ gian hàng
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {EXHIBITOR_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="flex flex-col justify-between border border-forest/15 bg-ivory/70 p-7"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                    {cat.countLabel}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                    {cat.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-6 border-t border-forest/10 pt-4">
                  <Link
                    href={SITE_CONFIG.ctaLinks.exhibitor.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:text-gold-dark"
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
      <section className="border-t border-forest/10 bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border border-forest/15 bg-white p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sage">
                  <ShieldAlert className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                  <span>Đơn vị tổ chức & Đồng hành</span>
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">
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
                className="shrink-0 border border-forest bg-forest px-6 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-forest-dark"
              >
                Liên hệ hợp tác & Tài trợ
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11. News and Updates */}
      <section className="border-t border-forest/10 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
                Bản tin sự kiện
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                Tin tức & Cập nhật mới nhất
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-gold-dark"
            >
              Tất cả tin tức
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {NEWS_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between border border-forest/12 bg-ivory/60 p-6 transition-colors hover:border-forest/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    <span className="text-forest">{article.category}</span>
                    <span>{article.publishedAt}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-ink">
                    <Link
                      href={`/news/${article.slug}`}
                      className="hover:text-forest"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-forest/10">
                  <Link
                    href={`/news/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:text-gold-dark"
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

      {/* 12. Photo Gallery */}
      <section className="border-t border-forest/10 bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
                Khoảnh khắc lễ hội
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                Thư viện hình ảnh
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-gold-dark"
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
      <section className="border-t border-forest/10 bg-beige/50 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Badge variant="tentative">Địa điểm dự kiến</Badge>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              {SITE_CONFIG.venue.name}
            </h2>
            <p className="mt-2 text-base text-muted">
              {SITE_CONFIG.venue.address}
            </p>
            <p className="mt-2 text-xs text-muted">
              {SITE_CONFIG.venue.provisionalNote}
            </p>

            <div className="mt-8 space-y-4 border-t border-forest/15 pt-6 text-sm">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-forest" aria-hidden="true" />
                <span className="font-medium">
                  Hotline: {SITE_CONFIG.contact.hotlines.join(" – ")}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-forest" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="font-medium text-forest hover:underline"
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
                className="inline-flex items-center gap-2 border border-forest bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-white"
              >
                Mở trên Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] border border-forest/15 bg-white p-3">
              <iframe
                title="Bản đồ vị trí dự kiến Bảo tàng Quảng Trị"
                src="https://www.google.com/maps?q=B%E1%BA%A3o+t%C3%A0ng+Qu%E1%BA%A3ng+Tr%E1%BB%8B,+08+H%C3%B9ng+V%C6%B0%C6%A1ng,+%C4%90%E1%BB%93ng+H%E1%BB%9Bi&output=embed"
                className="h-full min-h-[280px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 15. Final Registration CTA Section */}
      <section className="bg-forest-dark py-20 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-serif text-lg italic text-gold">
            &ldquo;{SITE_CONFIG.closingMessage}&rdquo;
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl lg:text-5xl">
            Đồng hành cùng Vegan Food Fair 2027
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ivory/80 sm:text-base">
            Đăng ký gian hàng xanh, đặt vé Đại tiệc Buffet Thuần chay 40 món
            (399.000 VNĐ/người) hoặc theo dõi lịch mở cổng Chương trình Yoga
            Cộng Đồng.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row sm:flex-wrap">
            <Link
              href={SITE_CONFIG.ctaLinks.exhibitor.href}
              className="bg-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.15em] text-ink transition-colors hover:bg-ivory"
            >
              {SITE_CONFIG.ctaLinks.exhibitor.label}
            </Link>
            <Link
              href={SITE_CONFIG.ctaLinks.buffet.href}
              className="border border-ivory/70 bg-forest px-7 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-ivory hover:text-ink"
            >
              {SITE_CONFIG.ctaLinks.buffet.label}
            </Link>
            <Link
              href={SITE_CONFIG.ctaLinks.run.href}
              className="border border-gold/60 px-7 py-4 text-xs font-bold uppercase tracking-[0.15em] text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              {SITE_CONFIG.ctaLinks.run.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
