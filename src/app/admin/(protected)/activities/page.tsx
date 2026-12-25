import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { FEATURED_ACTIVITIES } from "@/data/event-content";
import {
  syncProgramActivitiesAction,
  upsertActivityAction,
} from "@/features/admin/cms-actions";

const DEPRECATED_SLUGS = new Set([
  "banh-loc-que-huong",
  "ao-dai-viet-sac-xuan",
  "quang-tri-buoc-chan-xanh",
  "khai-mac-van-nghe-ao-dai-doan-trang",
  "banh-mi-yeu-thuong-va-workshop-xanh",
  "workshop-danh-thuc-sinh-khi",
]);

export default async function AdminActivitiesPage() {
  await requireStaffRole(["admin", "content_editor"]);
  const supabase = await createSupabaseServerClient();

  let dbActivities: Array<{
    id: string;
    slug: string;
    title: string;
    subtitle: string;
    summary: string;
    time_label: string;
    location_label: string;
    is_tentative: boolean;
    tentative_note: string | null;
    is_published: boolean;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("activities")
      .select("*")
      .order("sort_order");
    dbActivities = data ?? [];
  }

  const activeDbActivities = dbActivities.filter(
    (a) => !DEPRECATED_SLUGS.has(a.slug)
  );
  const hasDeprecatedOrMissing =
    dbActivities.some((a) => DEPRECATED_SLUGS.has(a.slug)) ||
    activeDbActivities.length < FEATURED_ACTIVITIES.length;

  const items =
    activeDbActivities.length > 0 && !hasDeprecatedOrMissing
      ? activeDbActivities
      : FEATURED_ACTIVITIES.map((a) => ({
          id:
            activeDbActivities.find((d) => d.slug === a.slug)?.id ?? "",
          slug: a.slug,
          title: a.title,
          subtitle: a.subtitle,
          summary: a.summary,
          time_label: a.timeLabel,
          location_label: a.locationLabel,
          is_tentative: a.isTentative,
          tentative_note: a.tentativeNote ?? "",
          is_published: true,
        }));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold">
            Quản lý Hoạt động Sự kiện
          </h1>
          <p className="mt-1 text-sm text-muted">
            Chỉnh sửa tiêu đề, thời gian, địa điểm và trạng thái Dự kiến/Chính
            thức của từng hoạt động trong Supabase.
          </p>
        </div>

        <form action={syncProgramActivitiesAction}>
          <button
            type="submit"
            className="cursor-pointer border border-forest bg-forest px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-forest-dark"
          >
            Đồng bộ theo Chương trình 3 ngày mới
          </button>
        </form>
      </div>

      <div className="space-y-6">
        {items.map((a) => (
          <form
            key={a.slug}
            action={upsertActivityAction}
            className="space-y-4 border border-forest/15 bg-white p-6 text-ink"
          >
            <input type="hidden" name="id" value={a.id} />
            <input type="hidden" name="slug" value={a.slug} />

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-forest/10 pb-3">
              <span className="font-mono text-xs font-semibold text-forest">
                /activities/{a.slug}
              </span>
              <div className="flex items-center gap-4 text-xs">
                <label className="flex cursor-pointer items-center gap-1.5">
                  <input
                    type="checkbox"
                    name="isTentative"
                    defaultChecked={a.is_tentative}
                    className="h-4 w-4 accent-forest"
                  />
                  <span>Đánh dấu Dự kiến</span>
                </label>
                <label className="flex cursor-pointer items-center gap-1.5">
                  <input
                    type="checkbox"
                    name="isPublished"
                    defaultChecked={a.is_published}
                    className="h-4 w-4 accent-forest"
                  />
                  <span>Hiển thị công khai</span>
                </label>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase">
                  Tên hoạt động
                </label>
                <input
                  name="title"
                  defaultValue={a.title}
                  required
                  className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase">
                  Phụ đề
                </label>
                <input
                  name="subtitle"
                  defaultValue={a.subtitle}
                  className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase">
                  Thời gian
                </label>
                <input
                  name="timeLabel"
                  defaultValue={a.time_label}
                  className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase">
                  Địa điểm
                </label>
                <input
                  name="locationLabel"
                  defaultValue={a.location_label}
                  className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase">
                Tóm tắt
              </label>
              <textarea
                name="summary"
                rows={2}
                defaultValue={a.summary}
                className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase">
                Ghi chú dự kiến (nếu có)
              </label>
              <input
                name="tentativeNote"
                defaultValue={a.tentative_note ?? ""}
                className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              className="cursor-pointer bg-forest px-5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-forest-dark"
            >
              Lưu thay đổi
            </button>
          </form>
        ))}
      </div>
    </div>
  );
}
