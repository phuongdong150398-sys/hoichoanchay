import { requireStaffRole } from "@/lib/permissions/rbac";
import { SCHEDULE_DAYS } from "@/data/event-content";

export default async function AdminSchedulePage() {
  await requireStaffRole(["admin", "content_editor"]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink">
          Quản lý Lịch trình 03 Ngày
        </h1>
        <p className="mt-1 text-sm text-muted">
          Quản lý khung giờ, mô tả, địa điểm và trạng thái dự kiến cho từng ngày
          sự kiện.
        </p>
      </div>

      <div className="space-y-6">
        {SCHEDULE_DAYS.map((day) => (
          <div
            key={day.dateKey}
            className="border border-forest/15 bg-white p-6"
          >
            <h2 className="font-serif text-xl font-semibold text-forest">
              {day.dateLabel} — {day.themeTitle}
            </h2>
            <div className="mt-4 divide-y divide-forest/10">
              {day.slots.map((slot) => (
                <div key={slot.id} className="py-3 text-sm">
                  <p className="font-semibold text-ink">
                    {slot.time} — {slot.title}
                  </p>
                  <p className="text-xs text-muted">{slot.location}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
