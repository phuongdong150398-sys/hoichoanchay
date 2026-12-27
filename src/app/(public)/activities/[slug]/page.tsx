import Link from "next/link";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { FEATURED_ACTIVITIES } from "@/data/event-content";
import { PageHeader } from "@/components/ui/PageHeader";

const LEGACY_ACTIVITY_SLUGS = new Set([
  "ao-dai-viet-sac-xuan",
  "quang-tri-buoc-chan-xanh",
  "khai-mac-van-nghe-ao-dai-doan-trang",
  "banh-mi-yeu-thuong-va-workshop-xanh",
  "workshop-danh-thuc-sinh-khi",
  "van-hoa-nghe-thuat-va-ao-dai",
  "thien-nguyen-va-ve-tranh-vi-hoa-binh",
  "yoga-cong-dong-va-workshop-dinh-duong",
]);

const PROFILE_REDIRECT_SLUGS = new Set([
  "ao-dai-doan-trang",
  "banh-mi-yeu-thuong",
  "gian-bep-xanh",
  "ve-tranh-vi-hoa-binh",
  "danh-thuc-sinh-khi",
  "ky-luc-ban-do-viet-nam-bang-banh-loc-chay",
]);

export function generateStaticParams() {
  return FEATURED_ACTIVITIES.map((a) => ({ slug: a.slug }));
}

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "banh-loc-que-huong") {
    redirect("/hoat-dong/ky-luc-ban-do-viet-nam-bang-banh-loc-chay");
  }
  if (PROFILE_REDIRECT_SLUGS.has(slug)) {
    redirect(`/hoat-dong/${slug}`);
  }
  if (LEGACY_ACTIVITY_SLUGS.has(slug)) {
    redirect("/lich-trinh");
  }
  const activity = FEATURED_ACTIVITIES.find((a) => a.slug === slug);

  if (!activity) {
    notFound();
  }

  return (
    <>
      <PageHeader
        eyebrow={`Hoạt động ${activity.number}`}
        title={activity.title}
        description={activity.subtitle}
        isTentative={activity.isTentative}
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/activities"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:text-gold-dark"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Quay lại danh sách hoạt động
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] overflow-hidden border border-forest/15 bg-beige">
                <Image
                  src={activity.imageSrc}
                  alt={activity.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-8 space-y-4 text-base leading-relaxed text-ink/85">
                <p>{activity.summary}</p>
                <p>{activity.description}</p>
              </div>

              <div className="mt-8 border border-forest/15 bg-white p-6">
                <h2 className="font-serif text-xl font-semibold text-ink">
                  Điểm nhấn chương trình
                </h2>
                <ul className="mt-4 space-y-3">
                  {activity.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-muted"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="border border-forest/15 bg-white p-6">
                <h2 className="font-serif text-xl font-semibold text-ink">
                  Thông tin tổ chức
                </h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-4 w-4 text-forest" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-muted">
                        Thời gian
                      </dt>
                      <dd className="font-medium text-ink">
                        {activity.timeLabel}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-forest" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-muted">
                        Địa điểm
                      </dt>
                      <dd className="font-medium text-ink">
                        {activity.locationLabel}
                      </dd>
                    </div>
                  </div>
                </dl>

                {activity.tentativeNote && (
                  <p className="mt-6 border-l-2 border-gold bg-ivory p-3.5 text-xs leading-relaxed text-muted">
                    {activity.tentativeNote}
                  </p>
                )}

                {activity.ctaHref && activity.ctaLabel && (
                  <Link
                    href={activity.ctaHref}
                    className="mt-6 block w-full bg-forest px-5 py-3.5 text-center text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-forest-dark"
                  >
                    {activity.ctaLabel}
                  </Link>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
