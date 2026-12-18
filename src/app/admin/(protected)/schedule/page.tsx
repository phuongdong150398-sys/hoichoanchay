import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { SCHEDULE_DAYS } from "@/data/event-content";
import {
  createScheduleSlotAction,
  deleteScheduleSlotAction,
} from "@/features/admin/cms-actions";

export default async function AdminSchedulePage() {
  await requireStaffRole(["admin", "content_editor"]);
  const supabase = await createSupabaseServerClient();

  let dbSlots: Array<{
    id: string;
    event_date: string;
    day_theme: string;
    start_time: string;
    end_time: string | null;
    title: string;
    description: string;
    location: string;
    is_tentative: boolean;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("event_schedule")
      .select("*")
      .order("event_date")
      .order("sort_order");
    dbSlots = data ?? [];
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Quản lý Lịch trình 03 Ngày
        </h1>
        <p className="mt-1 text-sm text-muted">
          Thêm hoặc xóa khung giờ hoạt động cho các ngày 31/12/2026, 01/01/2027
          và 02/01/2027.
        </p>
      </div>

      {/* Add Schedule Slot Form */}
      <form
        action={createScheduleSlotAction}
        className="space-y-4 border border-forest/20 bg-white p-6 text-ink"
      >
        <h2 className="font-serif text-xl font-semibold">
          + Thêm khung giờ sự kiện
        </h2>
        <div className="grid gap-4 sm:grid-cols-4">
          <div>
            <label className="block text-xs font-semibold uppercase">
              Ngày sự kiện *
            </label>
            <select
              name="eventDate"
              required
              className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
            >
              <option value="2026-12-31">31/12/2026 (Ngày 01 – Gieo Mầm)</option>
              <option value="2027-01-01">01/01/2027 (Ngày 02 – Lan Tỏa)</option>
              <option value="2027-01-02">02/01/2027 (Ngày 03 – Kết Nối)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase">
              Giờ bắt đầu *
            </label>
            <input
              name="startTime"
              required
              placeholder="08:00"
              className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase">
              Giờ kết thúc
            </label>
            <input
              name="endTime"
              placeholder="10:30"
              className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase">
              Thứ tự
            </label>
            <input
              name="sortOrder"
              type="number"
              defaultValue={0}
              className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase">
              Tên hoạt động *
            </label>
            <input
              name="title"
              required
              placeholder="VD: Khai mạc Lễ hội..."
              className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase">
              Địa điểm
            </label>
            <input
              name="location"
              placeholder="Sân khấu chính Hội chợ"
              className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase">Mô tả</label>
          <textarea
            name="description"
            rows={2}
            className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
          />
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-xs">
          <input
            type="checkbox"
            name="isTentative"
            defaultChecked
            className="h-4 w-4 accent-forest"
          />
          <span>Đánh dấu lịch trình dự kiến</span>
        </label>

        <button
          type="submit"
          className="cursor-pointer bg-forest px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-forest-dark"
        >
          Thêm vào lịch trình
        </button>
      </form>

      {/* Database Slots */}
      <div className="space-y-4">
        <h2 className="font-serif text-xl font-semibold">
          Lịch trình đã lưu trong Supabase ({dbSlots.length})
        </h2>
        {dbSlots.length === 0 ? (
          <p className="border border-dashed border-forest/20 bg-white p-6 text-sm text-muted">
            Chưa có khung giờ tùy chỉnh trong Supabase. Website đang hiển thị
            lịch trình khung mặc định bên dưới.
          </p>
        ) : (
          <div className="divide-y divide-forest/10 border border-forest/15 bg-white text-ink">
            {dbSlots.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-xs font-semibold text-forest">
                    {slot.event_date} • {slot.start_time}
                    {slot.end_time ? ` – ${slot.end_time}` : ""}
                  </p>
                  <p className="font-semibold">{slot.title}</p>
                  <p className="text-xs text-muted">{slot.location}</p>
                </div>
                <form action={deleteScheduleSlotAction}>
                  <input type="hidden" name="id" value={slot.id} />
                  <button
                    type="submit"
                    className="cursor-pointer border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                  >
                    Xóa
                  </button>
                </form>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Static Reference */}
      <div className="space-y-4 opacity-85">
        <h2 className="font-serif text-xl font-semibold">
          Khung lịch trình mặc định 03 ngày
        </h2>
        {SCHEDULE_DAYS.map((day) => (
          <div
            key={day.dateKey}
            className="border border-forest/15 bg-white p-5 text-ink"
          >
            <h3 className="font-serif text-lg font-semibold text-forest">
              {day.dateLabel} — {day.themeTitle}
            </h3>
            <div className="mt-3 divide-y divide-forest/10">
              {day.slots.map((slot) => (
                <div key={slot.id} className="py-2 text-sm">
                  <p className="font-semibold">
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
