import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { FEATURED_ACTIVITIES } from "@/data/event-content";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Sáu nhóm hoạt động trọng điểm | Vegan Food Fair 2027",
  description:
    "Khám phá 06 nhóm hoạt động trọng điểm tại Hội chợ Ẩm thực Thuần chay 2027: 30 Gian hàng xanh, Sắc màu văn hóa Việt (gồm Nghi thức Thắp sáng thịnh vượng lúc 18h45 ngày 31/12), Lan tỏa yêu thương, Kết nối cộng đồng, Workshop Đánh thức sinh khí và Đại tiệc Buffet hơn 40 món.",
  alternates: { canonical: "/activities" },
};

export default function ActivitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${SITE_CONFIG.dateRangeLabel} • ${SITE_CONFIG.venue.shortAddress}`}
        title="Sáu nhóm hoạt động trọng điểm"
        description="Hội chợ mở cửa tự do cho khách tham quan; riêng Đại tiệc Buffet Thuần chay hơn 40 món (17h00 – 20h00 ngày 02/01/2027) áp dụng vé đăng ký riêng."
      />

      <section className="bg-surface-green py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                        <span className="rounded-lg bg-gold-soft px-2.5 py-0.5 font-serif text-base font-bold text-forest-dark">
                          Hoạt động {activity.number}
                        </span>
                        {activity.isTentative && (
                          <Badge variant="tentative">Cập nhật giờ sau</Badge>
                        )}
                      </div>

                      <h2 className="mt-3 font-serif text-2xl font-bold text-heading">
                        {activity.title}
                      </h2>
                      <p className="mt-1 text-xs font-semibold text-sage">
                        {activity.subtitle}
                      </p>

                      <div className="mt-3 space-y-1 text-xs text-muted">
                        <p className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 shrink-0 text-sage" />
                          <span>{activity.timeLabel}</span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-sage" />
                          <span>{activity.locationLabel}</span>
                        </p>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-ink">
                        {activity.summary}
                      </p>
                    </div>

                    <div className="border-t border-border-green bg-cream/60 p-5">
                      <Link
                        href={activity.ctaHref || `/activities/${activity.slug}`}
                        className={
                          activity.slug === "dai-tiec-buffet-thuan-chay-40-mon" ||
                          isRecordHighlight
                            ? "btn-primary-gold flex w-full items-center justify-center gap-2 px-4 py-2.5 text-xs uppercase tracking-wider sm:inline-flex sm:w-auto sm:px-6"
                            : "btn-secondary-green flex w-full items-center justify-center gap-2 px-4 py-2.5 text-xs uppercase tracking-wider"
                        }
                      >
                        {activity.ctaLabel || "Xem chi tiết"}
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
    </>
  );
}
