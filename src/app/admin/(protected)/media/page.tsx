import { requireStaffRole } from "@/lib/permissions/rbac";
import { GALLERY_PREVIEW_ITEMS } from "@/data/event-content";

export default async function AdminMediaPage() {
  await requireStaffRole(["admin", "content_editor"]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink">
          Thư viện Media & Hình ảnh
        </h1>
        <p className="mt-1 text-sm text-muted">
          Tải lên ảnh sự kiện thực tế qua Supabase Storage (giới hạn định dạng
          ảnh và dung lượng an toàn).
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_PREVIEW_ITEMS.map((item) => (
          <div
            key={item.id}
            className="border border-forest/15 bg-white p-5 text-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-forest">
              {item.category}
            </p>
            <p className="mt-1 font-serif text-lg font-semibold text-ink">
              {item.title}
            </p>
            <p className="mt-2 text-xs text-muted">{item.caption}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
