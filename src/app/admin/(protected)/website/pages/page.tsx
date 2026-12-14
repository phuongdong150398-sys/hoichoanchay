import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { upsertWebsitePageAction } from "@/features/admin/cms-actions";

export default async function AdminWebsitePagesPage() {
  await requireStaffRole(["admin", "content_editor"]);
  const supabase = await createSupabaseServerClient();

  let pages: Array<{
    id: string;
    slug: string;
    title: string;
    content: { body?: string };
    is_published: boolean;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("website_pages")
      .select("id, slug, title, content, is_published");
    pages = (data as typeof pages) ?? [];
  }

  return (
    <div className="space-y-6">
      <Link
        href="/admin/website"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Quay lại Website CMS
      </Link>

      <h1 className="font-serif text-3xl font-semibold">
        Quản lý Trang nội dung
      </h1>

      <form
        action={upsertWebsitePageAction}
        className="space-y-4 border border-forest/20 bg-white p-6 text-ink"
      >
        <h2 className="font-serif text-lg font-semibold">
          + Tạo / Cập nhật trang nội dung
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase">
              Slug trang *
            </label>
            <input
              name="slug"
              required
              placeholder="huong-dan-tham-quan"
              className="mt-1 w-full border border-forest/20 px-3 py-2 font-mono text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase">
              Tiêu đề *
            </label>
            <input
              name="title"
              required
              placeholder="Hướng dẫn tham quan lễ hội"
              className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase">
            Nội dung
          </label>
          <textarea
            name="body"
            rows={4}
            className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
          />
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-xs">
          <input
            type="checkbox"
            name="isPublished"
            defaultChecked
            className="h-4 w-4 accent-forest"
          />
          <span>Xuất bản công khai</span>
        </label>
        <button
          type="submit"
          className="cursor-pointer bg-forest px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
        >
          Lưu trang nội dung
        </button>
      </form>

      <div className="border border-forest/15 bg-white p-6 text-sm text-ink">
        {pages.length === 0 ? (
          <p className="text-muted">
            Chưa có trang tùy chỉnh nào trong bảng <code>website_pages</code>.
          </p>
        ) : (
          <ul className="divide-y divide-forest/10">
            {pages.map((p) => (
              <li key={p.id} className="flex justify-between py-2.5">
                <span className="font-medium">{p.title}</span>
                <span className="font-mono text-xs text-forest">
                  /{p.slug} ({p.is_published ? "Đã xuất bản" : "Nháp"})
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
