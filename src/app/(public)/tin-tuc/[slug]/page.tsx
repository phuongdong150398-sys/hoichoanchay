import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { OFFICIAL_NEWS_ARTICLES } from "@/data/news";
import { isPromoActive } from "@/data/promotion";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { buildArticleJsonLd } from "@/lib/seo/structured-data";

export function generateStaticParams() {
  return OFFICIAL_NEWS_ARTICLES.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = OFFICIAL_NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Tin tức sự kiện" };
  return {
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: { canonical: `/tin-tuc/${article.slug}` },
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      type: "article",
      images: [{ url: article.imageSrc, alt: article.imageAlt }],
    },
  };
}

export default async function TinTucDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = OFFICIAL_NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = OFFICIAL_NEWS_ARTICLES.filter((a) =>
    article.relatedSlugs.includes(a.slug)
  );
  const isPoster = article.imageSrc.startsWith("/images/official/");
  const promoEnded = article.isPromoArticle && !isPromoActive();
  const articleJsonLd = buildArticleJsonLd(article);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <PageHeader
        eyebrow={`${article.category} • ${article.publishedAt}`}
        title={article.title}
        description={article.sourceLabel}
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <Link
            href="/tin-tuc"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-heading hover:text-forest-hover"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Quay lại Tin tức
          </Link>

          <article className="overflow-hidden rounded-2xl border border-border-gold bg-white p-6 shadow-xs sm:p-10">
            {promoEnded && (
              <div className="mb-4">
                <Badge variant="tentative">
                  Chương trình ưu đãi đã kết thúc sau 30/12/2026
                </Badge>
              </div>
            )}

            <div
              className={
                isPoster
                  ? "relative mx-auto mb-8 aspect-[3/4] max-h-[520px] w-full overflow-hidden rounded-xl border border-border-gold bg-cream p-3"
                  : "relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-xl border border-border-green bg-surface-green"
              }
            >
              <Image
                src={article.imageSrc}
                alt={article.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className={isPoster ? "object-contain" : "object-cover"}
              />
            </div>

            <p className="font-serif text-xl font-semibold leading-relaxed text-heading">
              {article.excerpt}
            </p>

            <div className="mt-6 space-y-4 border-t border-border-green pt-6 text-base leading-relaxed text-ink">
              {article.content.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-green pt-5 text-xs text-muted">
              <span>Nguồn tham khảo: {article.sourceLabel}</span>
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-heading hover:underline"
              >
                Xem nguồn chính thức
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          {related.length > 0 && (
            <div className="space-y-4 pt-4">
              <h2 className="font-serif text-2xl font-bold text-heading">
                Bài viết liên quan
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/tin-tuc/${rel.slug}`}
                    className="rounded-2xl border border-border-green bg-white p-5 transition-colors hover:border-gold"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-sage">
                      {rel.category} • {rel.publishedAt}
                    </p>
                    <h3 className="mt-2 font-serif text-lg font-bold text-heading">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {rel.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
