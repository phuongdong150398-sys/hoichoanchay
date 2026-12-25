import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { FEATURED_ACTIVITIES } from "@/data/event-content";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";

export const metadata = {
  title: "Chương trình & Hoạt động Lễ hội",
  description:
    "Khám phá hành trình trải nghiệm 3 ngày Gieo Mầm – Lan Tỏa – Kết Nối, không gian gian hàng xanh và Đại tiệc Buffet Thuần chay 40 món tại Vegan Food Fair 2027.",
};

export default function ActivitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Hành trình trải nghiệm 3 ngày"
        title="Các hoạt động theo Chương trình chính thức"
        description="Gieo Mầm (31/12/2026) — Lan Tỏa (01/01/2027) — Kết Nối (02/01/2027) cùng không gian gian hàng thuần chay và Đại tiệc Buffet 40 món."
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {FEATURED_ACTIVITIES.map((activity) => (
            <article
              key={activity.slug}
              className="grid items-center gap-8 rounded-2xl border border-border-green bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border-gold bg-cream">
                  <Image
                    src={activity.imageSrc}
                    alt={activity.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-lg bg-gold-soft px-3 py-1 font-serif text-xl font-bold text-forest-dark">
                    Hoạt động {activity.number}
                  </span>
                  {activity.isTentative && (
                    <Badge variant="tentative">Dự kiến</Badge>
                  )}
                </div>

                <h2 className="mt-2 font-serif text-2xl font-bold text-heading sm:text-3xl">
                  {activity.title}
                </h2>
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

                <p className="mt-4 text-sm leading-relaxed text-ink/85 sm:text-base">
                  {activity.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/activities/${activity.slug}`}
                    className="btn-secondary-green inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.12em]"
                  >
                    Xem chi tiết
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {activity.ctaHref && activity.ctaLabel && (
                    <Link
                      href={activity.ctaHref}
                      className="inline-flex items-center gap-2 rounded-[10px] border border-forest/35 bg-cream px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-heading hover:bg-surface-green"
                    >
                      {activity.ctaLabel}
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
