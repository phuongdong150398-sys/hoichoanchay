import { requireStaffRole } from "@/lib/permissions/rbac";
import { FEATURED_ACTIVITIES } from "@/data/event-content";

export default async function AdminActivitiesPage() {
  await requireStaffRole(["admin", "content_editor"]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Quản lý Hoạt động Sự kiện
        </h1>
        <p className="mt-1 text-sm text-muted">
          05 hoạt động trọng điểm của VEGAN FOOD FAIR 2027 (bao gồm trạng thái
          dự kiến và ghi chú xác nhận).
        </p>
      </div>

      <div className="grid gap-4">
        {FEATURED_ACTIVITIES.map((a) => (
          <div
            key={a.slug}
            className="flex flex-col justify-between gap-4 border border-forest/15 bg-white p-5 text-ink sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-forest">
                  {a.number}
                </span>
                <span className="text-xs uppercase text-muted">
                  {a.timeLabel}
                </span>
              </div>
              <h2 className="mt-1 font-serif text-xl font-semibold">
                {a.title}
              </h2>
              <p className="mt-1 text-xs text-muted">{a.summary}</p>
            </div>
            <span
              className={`shrink-0 border px-3 py-1 text-xs font-semibold ${
                a.isTentative
                  ? "border-gold bg-gold/15 text-ink"
                  : "border-forest bg-forest/10 text-forest"
              }`}
            >
              {a.isTentative ? "Dự kiến" : "Đã chốt"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
