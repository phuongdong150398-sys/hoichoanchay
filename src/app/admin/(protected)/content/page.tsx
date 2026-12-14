import { requireStaffRole } from "@/lib/permissions/rbac";
import { FEATURED_ACTIVITIES, NEWS_ARTICLES } from "@/data/event-content";

export default async function AdminContentPage() {
  await requireStaffRole(["admin", "content_editor"]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink">
          Quản lý Nội dung & Tin tức (CMS)
        </h1>
        <p className="mt-1 text-sm text-muted">
          Quản lý mô tả 05 hoạt động trọng điểm và các bản tin cập nhật.
        </p>
      </div>

      <div className="border border-forest/15 bg-white p-6">
        <h2 className="font-serif text-xl font-semibold text-ink">
          05 Hoạt động trọng điểm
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
