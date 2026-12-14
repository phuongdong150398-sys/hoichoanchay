import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { GALLERY_PREVIEW_ITEMS } from "@/data/event-content";
import {
  MediaLibraryClient,
  type GalleryDbRow,
  type MediaAssetRow,
} from "@/components/admin/MediaLibraryClient";

export default async function AdminMediaPage() {
  await requireStaffRole(["admin", "content_editor"]);
  const supabase = await createSupabaseServerClient();

  let assets: MediaAssetRow[] = [];
  let galleryRows: GalleryDbRow[] = [];

  if (supabase) {
    const [aRes, gRes] = await Promise.all([
      supabase
        .from("media_assets")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase.from("gallery").select("*"),
    ]);
    assets = (aRes.data as MediaAssetRow[]) ?? [];
    galleryRows = (gRes.data as GalleryDbRow[]) ?? [];
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Thư viện Media & Hình ảnh
        </h1>
        <p className="mt-1 text-sm text-muted">
          Tải ảnh sự kiện thực tế qua Supabase Storage (giới hạn định dạng ảnh
          và dung lượng tối đa 5MB), sao chép URL hoặc quản lý hiển thị Gallery.
        </p>
      </div>

      <MediaLibraryClient assets={assets} galleryRows={galleryRows} />

      <div className="space-y-3 border-t border-forest/15 pt-6">
        <h2 className="font-serif text-xl font-semibold">
          Bộ ảnh Concept mặc định trên website ({GALLERY_PREVIEW_ITEMS.length})
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_PREVIEW_ITEMS.map((item) => (
            <div
              key={item.id}
              className="border border-forest/15 bg-white p-4 text-sm text-ink"
            >
              <div className="relative mb-3 aspect-[4/3] overflow-hidden border border-forest/10 bg-ivory">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-forest">
                {item.category}
              </p>
              <p className="mt-1 font-serif text-lg font-semibold">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-muted">{item.caption}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
