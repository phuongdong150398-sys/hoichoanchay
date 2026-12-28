import Link from "next/link";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { FEATURED_ACTIVITIES, NEWS_ARTICLES } from "@/data/event-content";
import { MASCOT_OFFICIAL } from "@/data/branding";
import { PRESS_ARTICLES } from "@/data/press";
import { AVATAR_CAMPAIGN } from "@/data/avatar-campaign";

export default async function AdminContentPage() {
  await requireStaffRole(["admin", "content_editor"]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ink">
            Quản lý Nội dung &amp; Tin tức (CMS)
          </h1>
          <p className="mt-1 text-sm text-muted">
            Đồng bộ 06 hoạt động trọng điểm, Linh vật Lộc Lọc, Báo chí &amp; Truyền thông và Chiến dịch Thay Avatar.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/activities"
            className="border border-forest/20 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-forest hover:bg-ivory"
          >
            Quản lý 06 Hoạt động
          </Link>
          <Link
            href="/admin/schedule"
            className="border border-forest/20 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-forest hover:bg-ivory"
          >
            Lịch trình 3 ngày
          </Link>
        </div>
      </div>

      {/* V4.0 Modules Overview: Mascot & Avatar Campaign */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="border border-forest/15 bg-white p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-forest">
                Linh vật chính thức (V4.0)
              </p>
              <h2 className="mt-1 font-serif text-xl font-semibold text-ink">
                {MASCOT_OFFICIAL.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-gold-dark">
                &ldquo;{MASCOT_OFFICIAL.slogan}&rdquo;
              </p>
            </div>
            <Link
              href="/linh-vat-loc-loc"
              target="_blank"
              className="shrink-0 border border-forest/20 px-3 py-1.5 text-xs font-semibold text-forest hover:bg-ivory"
            >
              Xem trang
            </Link>
          </div>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={MASCOT_OFFICIAL.officialEventBadgeSrc}
              alt={MASCOT_OFFICIAL.altEventBadge}
              className="h-32 w-32 shrink-0 rounded-lg border border-forest/10 bg-ivory/60 object-contain p-2"
            />
            <div className="space-y-2 text-xs leading-relaxed text-muted">
              <p>{MASCOT_OFFICIAL.storyParagraphs[0]}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {MASCOT_OFFICIAL.meaningHighlights.map((item) => (
                  <span
                    key={item.word}
                    className="border border-gold/40 bg-ivory px-2.5 py-1 text-[11px] font-semibold text-forest"
                  >
                    {item.word}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border border-forest/15 bg-white p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-forest">
                Chiến dịch cộng đồng (V4.0)
              </p>
              <h2 className="mt-1 font-serif text-xl font-semibold text-ink">
                {AVATAR_CAMPAIGN.title}
              </h2>
            </div>
            {AVATAR_CAMPAIGN.khunghinhUrl && (
              <a
                href={AVATAR_CAMPAIGN.khunghinhUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 bg-forest px-3 py-1.5 text-xs font-semibold text-ivory hover:bg-forest-dark"
              >
                Mở Khunghinh.net
              </a>
            )}
          </div>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
            {AVATAR_CAMPAIGN.frameImageSrc && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={AVATAR_CAMPAIGN.frameImageSrc}
                alt={AVATAR_CAMPAIGN.frameImageAlt}
                className="h-32 w-32 shrink-0 rounded-lg border border-forest/10 bg-ivory/60 object-contain p-1"
              />
            )}
            <div className="space-y-2 text-xs leading-relaxed text-muted">
              <p>{AVATAR_CAMPAIGN.description}</p>
              {AVATAR_CAMPAIGN.khunghinhUrl && (
                <p className="break-all font-mono text-[11px] text-forest">
                  {AVATAR_CAMPAIGN.khunghinhUrl}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Press Coverage Overview */}
      <div className="border border-forest/15 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-xl font-semibold text-ink">
            Báo chí &amp; Truyền thông ({PRESS_ARTICLES.length})
          </h2>
          <Link
            href="/news"
            target="_blank"
            className="text-xs font-semibold text-forest hover:underline"
          >
            Xem chuyên mục Tin tức →
          </Link>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {PRESS_ARTICLES.map((article) => (
            <div
              key={article.id}
              className="flex flex-col justify-between gap-2 border border-forest/10 bg-ivory/40 p-4"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-forest">
                  {article.outlet} · {article.publishedAt}
                </p>
                <p className="mt-1 font-medium text-ink">{article.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-muted">
                  {article.description}
                </p>
              </div>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-forest hover:underline"
              >
                Đọc bài báo gốc ↗
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="border border-forest/15 bg-white p-6">
        <h2 className="font-serif text-xl font-semibold text-ink">
          06 Hoạt động trọng điểm
        </h2>
        <ul className="mt-4 divide-y divide-forest/10 text-sm">
          {FEATURED_ACTIVITIES.map((a) => (
            <li
              key={a.slug}
              className="flex items-center justify-between py-3"
            >
              <span>
                <strong>{a.number}.</strong> {a.title}
              </span>
              <span className="text-xs text-gold-dark">
                {a.isTentative ? "Dự kiến" : "Chính thức"}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border border-forest/15 bg-white p-6">
        <h2 className="font-serif text-xl font-semibold text-ink">
          Bài viết Tin tức
        </h2>
        <ul className="mt-4 divide-y divide-forest/10 text-sm">
          {NEWS_ARTICLES.map((n) => (
            <li
              key={n.slug}
              className="flex items-center justify-between py-3"
            >
              <span>{n.title}</span>
              <span className="text-xs text-muted">{n.publishedAt}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
