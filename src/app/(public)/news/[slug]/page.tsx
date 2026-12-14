import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/event-content";
import { PageHeader } from "@/components/ui/PageHeader";

export function generateStaticParams() {
  return NEWS_ARTICLES.map((n) => ({ slug: n.slug }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <PageHeader
        eyebrow={`${article.category} • ${article.publishedAt}`}
        title={article.title}
        isTentative={article.isProvisionalNotice}
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:text-gold-dark"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Quay lại Tin tức
          </Link>

          <div className="mt-8 border border-forest/15 bg-white p-8 sm:p-10">
            <p className="font-serif text-xl leading-relaxed text-ink">
              {article.excerpt}
            </p>
            <div className="mt-6 space-y-4 border-t border-forest/10 pt-6 text-base leading-relaxed text-muted">
              {article.content.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
