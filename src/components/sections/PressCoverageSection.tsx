import Image from "next/image";
import { Calendar, ExternalLink, Newspaper } from "lucide-react";
import { PRESS_ARTICLES } from "@/data/press";

export function PressCoverageSection({
  title = "Báo chí nói về sự kiện",
  eyebrow = "Báo chí & Truyền thông",
  compactHeader = false,
}: {
  title?: string;
  eyebrow?: string;
  compactHeader?: boolean;
}) {
  return (
    <section
      id="bao-chi"
      className="border-t border-border-green bg-surface-green py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-sage">
            <Newspaper className="h-4 w-4" aria-hidden="true" />
            <span>{eyebrow}</span>
          </span>
          <h2
            className={
              compactHeader
                ? "mt-2 font-serif text-2xl font-bold text-heading sm:text-3xl"
                : "mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl"
            }
          >
            {title}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRESS_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border-green bg-white shadow-xs transition-all hover:border-gold hover:shadow-md md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border-green bg-cream lg:col-span-5 lg:aspect-auto lg:h-full lg:min-h-[260px] lg:border-r lg:border-b-0">
                <Image
                  src={article.imageSrc}
                  alt={article.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="rounded-full border border-border-gold bg-gold-soft px-3 py-0.5 font-bold uppercase tracking-wider text-forest-dark">
                      {article.outlet}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-muted">
                      <Calendar className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                      Ngày công bố: {article.publishedAt}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-bold leading-snug text-heading sm:text-3xl">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/90 sm:text-base">
                    {article.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-green pt-5">
                  <span className="text-xs text-muted">
                    Nguồn chính thức: {article.outlet}
                  </span>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-green inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.12em]"
                  >
                    Đọc bài báo gốc
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
