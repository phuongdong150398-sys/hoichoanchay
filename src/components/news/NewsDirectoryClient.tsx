"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { EditorialNewsArticle } from "@/data/news";
import { isPromoActive } from "@/data/promotion";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

export function NewsDirectoryClient({
  articles,
}: {
  articles: EditorialNewsArticle[];
}) {
  const [selectedCat, setSelectedCat] = useState("Tất cả");
  const [promoActive, setPromoActive] = useState(true);

  useEffect(() => {
    setPromoActive(isPromoActive());
  }, []);

  const categories = useMemo(
    () => ["Tất cả", ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );

  const visible = useMemo(
    () =>
      selectedCat === "Tất cả"
        ? articles
        : articles.filter((a) => a.category === selectedCat),
    [articles, selectedCat]
  );

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Lọc tin tức theo danh mục"
        className="flex flex-wrap gap-2"
      >
        {categories.map((cat) => {
          const active = selectedCat === cat;
          return (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setSelectedCat(cat)}
              className={cn(
                "cursor-pointer rounded-[10px] border px-3.5 py-2 text-xs font-semibold transition-colors",
                active
                  ? "border-forest bg-forest text-ivory"
                  : "border-border-green bg-white text-heading hover:bg-surface-green"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((article) => {
          const isPoster = article.imageSrc.startsWith("/images/official/");
          const promoEnded = article.isPromoArticle && !promoActive;

          return (
            <article
              key={article.slug}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border-green bg-white shadow-xs transition-all hover:border-gold hover:shadow-md"
            >
              <div>
                <Link
                  href={`/tin-tuc/${article.slug}`}
                  className={cn(
                    "relative block aspect-[16/10] w-full overflow-hidden border-b border-border-green",
                    isPoster ? "bg-cream p-2" : "bg-surface-green"
                  )}
                >
                  <Image
                    src={article.imageSrc}
                    alt={article.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={isPoster ? "object-contain" : "object-cover"}
                  />
                </Link>

                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                    <span className="font-bold uppercase tracking-wider text-sage">
                      {article.category}
                    </span>
                    <span>{article.publishedAt}</span>
                  </div>

                  {promoEnded && (
                    <div className="mt-2">
                      <Badge variant="tentative">Ưu đãi đã kết thúc</Badge>
                    </div>
                  )}

                  <h2 className="mt-3 font-serif text-xl font-bold leading-snug text-heading">
                    <Link
                      href={`/tin-tuc/${article.slug}`}
                      className="hover:text-forest-hover"
                    >
                      {article.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="border-t border-border-green bg-cream/60 px-6 py-4">
                <Link
                  href={`/tin-tuc/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-heading hover:text-forest-hover"
                >
                  Đọc chi tiết
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
