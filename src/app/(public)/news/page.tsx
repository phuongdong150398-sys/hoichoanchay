import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NEWS_ARTICLES } from "@/data/event-content";
import { Badge } from "@/components/ui/Badge";

export const metadata = {
  title: "Tin tức & Cập nhật",
  description:
    "Thông báo chính thức, tiến độ chuẩn bị và tin tức mới nhất về Vegan Food Fair 2027 tại Quảng Trị.",
};

export default function NewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Bản tin sự kiện"
        title="Tin tức & Thông báo"
        description="Cập nhật thông tin tổ chức, lịch trình và các hoạt động cộng đồng của Vegan Food Fair 2027."
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {NEWS_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between rounded-2xl border border-border-green bg-white p-7 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-muted">
                  <span className="font-semibold uppercase tracking-wider text-forest">
                    {article.category}
                  </span>
                  <span>{article.publishedAt}</span>
                </div>
                {article.isProvisionalNotice && (
                  <div className="mt-3">
                    <Badge variant="tentative">Thông tin dự kiến</Badge>
                  </div>
                )}
                <h2 className="mt-4 font-serif text-xl font-semibold leading-snug text-ink">
                  <Link
                    href={`/news/${article.slug}`}
                    className="hover:text-forest"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-6 border-t border-forest/10 pt-4">
                <Link
                  href={`/news/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-heading hover:text-forest-hover"
                >
                  Đọc chi tiết
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
