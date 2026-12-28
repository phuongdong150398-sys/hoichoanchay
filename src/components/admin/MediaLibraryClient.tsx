"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, Copy, Trash2, CheckCircle2, ImagePlus } from "lucide-react";
import { useAdminToast } from "@/components/admin/AdminToast";
import {
  deleteMediaAssetAction,
  toggleGalleryPublishAction,
} from "@/features/admin/cms-actions";

export interface MediaAssetRow {
  id: string;
  storage_path: string;
  public_url: string;
  alt_text: string;
  mime_type: string;
  size_bytes: number;
  created_at: string;
}

export interface GalleryDbRow {
  id: string;
  media_id: string;
  title: string;
  caption: string;
  category: string;
  is_real_event_photo: boolean;
  is_published: boolean;
}

export function MediaLibraryClient({
  assets,
  galleryRows,
}: {
  assets: MediaAssetRow[];
  galleryRows: GalleryDbRow[];
}) {
  const router = useRouter();
  const { showToast } = useAdminToast();
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [altText, setAltText] = useState("");
  const [category, setCategory] = useState("Không gian hội chợ");
  const [addToGallery, setAddToGallery] = useState(true);
  const [isRealEventPhoto, setIsRealEventPhoto] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      showToast("Vui lòng chọn tệp ảnh để tải lên.", "error");
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("title", title || file.name);
      fd.append("altText", altText || title || file.name);
      fd.append("category", category);
      fd.append("addToGallery", String(addToGallery));
      fd.append("isRealEventPhoto", String(isRealEventPhoto));

      const res = await fetch("/api/admin/media/upload", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        showToast(json.error ?? "Tải ảnh thất bại.", "error");
        return;
      }

      showToast("Đã tải ảnh lên Supabase Storage thành công!", "success");
      setFile(null);
      setTitle("");
      setAltText("");
      router.refresh();
    } catch {
      showToast("Lỗi mạng khi tải ảnh lên.", "error");
    } finally {
      setUploading(false);
    }
  };

  const copyUrl = async (url: string) => {
    await navigator.clipboard.writeText(url);
    showToast("Đã sao chép đường dẫn ảnh.", "info");
  };

  return (
    <div className="space-y-8">
      {/* Upload Form */}
      <form
        onSubmit={handleUpload}
        className="space-y-4 border border-forest/20 bg-white p-6 text-ink"
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-forest">
          <ImagePlus className="h-5 w-5" />
          <span>Tải ảnh mới lên Supabase Storage</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase">
              Chọn tệp ảnh (JPG, PNG, WEBP, SVG — tối đa 5MB) *
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif,image/svg+xml"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="mt-2 block w-full cursor-pointer border border-forest/20 bg-ivory/40 px-3 py-2 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase">
              Tiêu đề ảnh
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="VD: Gian hàng thuần chay"
              className="mt-2 w-full border border-forest/20 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase">
              Danh mục
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-2 w-full border border-forest/20 px-3 py-2 text-sm"
            >
              <option value="Không gian hội chợ">Không gian hội chợ</option>
              <option value="Nghi thức & Văn hóa">Nghi thức & Văn hóa</option>
              <option value="Buffet 40 món">Buffet hơn 40 món</option>
              <option value="Văn hóa nghệ thuật">Văn hóa nghệ thuật</option>
              <option value="Workshop & Cộng đồng">Workshop & Cộng đồng</option>
              <option value="Cộng đồng">Cộng đồng</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase">
            Chú thích / Alt text (SEO)
          </label>
          <input
            type="text"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            placeholder="Mô tả ngắn nội dung ảnh..."
            className="mt-2 w-full border border-forest/20 px-3 py-2 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={addToGallery}
              onChange={(e) => setAddToGallery(e.target.checked)}
              className="h-4 w-4 accent-forest"
            />
            <span>Hiển thị trong Thư viện Gallery công khai</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={isRealEventPhoto}
              onChange={(e) => setIsRealEventPhoto(e.target.checked)}
              className="h-4 w-4 accent-forest"
            />
            <span>Đây là ảnh chụp thực tế của Ban Tổ chức</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={uploading}
          className="inline-flex cursor-pointer items-center gap-2 bg-forest px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-forest-dark disabled:opacity-50"
        >
          <Upload className="h-4 w-4" />
          {uploading ? "Đang tải ảnh lên..." : "Tải ảnh lên ngay"}
        </button>
      </form>

      {/* Uploaded Assets Grid */}
      <div className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold">
          Ảnh đã tải lên Supabase ({assets.length})
        </h2>

        {assets.length === 0 ? (
          <div className="border border-dashed border-forest/20 bg-white p-8 text-center text-sm text-muted">
            Chưa có ảnh nào được tải lên Supabase Storage. Hãy dùng biểu mẫu ở
            trên để tải ảnh đầu tiên.
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {assets.map((asset) => {
              const gal = galleryRows.find((g) => g.media_id === asset.id);
              return (
                <div
                  key={asset.id}
                  className="flex flex-col justify-between border border-forest/15 bg-white p-4 text-ink"
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden border border-forest/10 bg-ivory">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={asset.public_url}
                        alt={asset.alt_text}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-3 truncate text-sm font-semibold">
                      {gal?.title ?? asset.alt_text}
                    </p>
                    <p className="text-xs text-muted">
                      {(asset.size_bytes / 1024).toFixed(0)} KB •{" "}
                      {gal?.is_real_event_photo ? "Ảnh thực tế" : "Ảnh concept"}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-forest/10 pt-3">
                    <button
                      type="button"
                      onClick={() => void copyUrl(asset.public_url)}
                      className="inline-flex cursor-pointer items-center gap-1 border border-forest/20 px-2.5 py-1.5 text-xs font-semibold text-forest hover:bg-ivory"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy URL
                    </button>

                    {gal && (
                      <form action={toggleGalleryPublishAction}>
                        <input type="hidden" name="id" value={gal.id} />
                        <input
                          type="hidden"
                          name="nextPublished"
                          value={gal.is_published ? "false" : "true"}
                        />
                        <button
                          type="submit"
                          className="inline-flex cursor-pointer items-center gap-1 border border-forest/20 px-2.5 py-1.5 text-xs font-semibold"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-forest" />
                          {gal.is_published ? "Đang hiện" : "Đang ẩn"}
                        </button>
                      </form>
                    )}

                    <form action={deleteMediaAssetAction}>
                      <input type="hidden" name="id" value={asset.id} />
                      <input
                        type="hidden"
                        name="storagePath"
                        value={asset.storage_path}
                      />
                      <button
                        type="submit"
                        className="inline-flex cursor-pointer items-center gap-1 border border-red-300 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Xóa
                      </button>
                    </form>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
