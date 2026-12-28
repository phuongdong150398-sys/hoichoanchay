import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Info,
  MapPin,
  Phone,
} from "lucide-react";
import { ACTIVITY_PROFILES } from "@/data/activity-profiles";
import { PageHeader } from "@/components/ui/PageHeader";
import { SITE_CONFIG } from "@/config/site";

export function generateStaticParams() {
  return ACTIVITY_PROFILES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const profile = ACTIVITY_PROFILES.find((p) => p.slug === slug);
  if (!profile) return { title: "Hồ sơ hoạt động" };
  return {
    title: profile.metaTitle,
    description: profile.metaDescription,
    alternates: { canonical: `/hoat-dong/${profile.slug}` },
  };
}

export default async function ActivityProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profile = ACTIVITY_PROFILES.find((p) => p.slug === slug);
  if (!profile) notFound();

  const related = ACTIVITY_PROFILES.filter((p) =>
    profile.relatedSlugs.includes(p.slug)
  );

  return (
    <>
      <PageHeader
        eyebrow={profile.eyebrow}
        title={profile.title}
        description={profile.subtitle}
        isTentative={profile.isTentative}
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/activities"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-heading hover:text-forest-hover"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Quay lại 06 nhóm hoạt động
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-2 border-border-gold bg-cream shadow-xs">
                <Image
                  src={profile.imageSrc}
                  alt={profile.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              <div className="space-y-4 rounded-2xl border border-border-green bg-white p-6 text-base leading-relaxed text-ink sm:p-8">
                {profile.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="rounded-2xl border border-border-green bg-white p-6 sm:p-8">
                <h2 className="font-serif text-xl font-bold text-heading">
                  Nội dung đã xác nhận
                </h2>
                <ul className="mt-4 space-y-3">
                  {profile.confirmedPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm text-ink"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-border-gold bg-white p-6 shadow-xs">
                <h2 className="font-serif text-xl font-bold text-heading">
                  Thông tin tổ chức
                </h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-4 w-4 text-sage" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Thời gian
                      </dt>
                      <dd className="font-medium text-ink">{profile.dateNote}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-sage" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Địa điểm
                      </dt>
                      <dd className="font-medium text-ink">{profile.location}</dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-5 flex items-start gap-2.5 rounded-r-xl border-l-4 border-gold bg-cream p-3.5 text-xs leading-relaxed text-muted">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                  <p>{profile.pendingNote}</p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-border-green pt-5">
                  <Link
                    href="/lich-trinh"
                    className="btn-secondary-green flex w-full items-center justify-center gap-2 px-4 py-3 text-xs uppercase tracking-wider"
                  >
                    Xem lịch trình 3 ngày
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-[10px] border border-border-green bg-cream px-4 py-3 text-xs font-bold uppercase tracking-wider text-heading hover:bg-surface-green"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    Liên hệ Ban Tổ chức
                  </Link>
                </div>
              </div>

              {related.length > 0 && (
                <div className="rounded-2xl border border-border-green bg-surface-green p-6">
                  <h3 className="font-serif text-lg font-bold text-heading">
                    Hoạt động liên quan
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {related.map((rel) => (
                      <li key={rel.slug}>
                        <Link
                          href={`/hoat-dong/${rel.slug}`}
                          className="block rounded-xl border border-border-green bg-white p-3.5 transition-colors hover:border-gold"
                        >
                          <p className="font-serif text-base font-bold text-heading">
                            {rel.title}
                          </p>
                          <p className="mt-0.5 text-xs text-muted">
                            {rel.subtitle}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
