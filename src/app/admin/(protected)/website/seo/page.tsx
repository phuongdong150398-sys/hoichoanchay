import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { SITE_CONFIG } from "@/config/site";
import { upsertWebsiteSeoAction } from "@/features/admin/cms-actions";

export default async function AdminWebsiteSeoPage() {
  await requireStaffRole(["admin", "content_editor"]);
  const supabase = await createSupabaseServerClient();

  let seoRows: Array<{
    id: string;
    route_path: string;
    meta_title: string;
    meta_description: string;
    og_image_url: string | null;
  }> = [];

  if (supabase) {
    const { data } = await supabase.from("website_seo").select("*");
    seoRows = data ?? [];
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
        Cấu hình SEO & Open Graph
      </h1>

      <form
        action={upsertWebsiteSeoAction}
        className="space-y-4 border border-forest/20 bg-white p-6 text-ink"
      >
        <h2 className="font-serif text-lg font-semibold">
          Cập nhật thẻ Meta cho đường dẫn
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase">
              Đường dẫn Route *
            </label>
            <input
              name="routePath"
              required
              defaultValue="/"
              className="mt-1 w-full border border-forest/20 px-3 py-2 font-mono text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase">
              URL Ảnh OG (Open Graph)
            </label>
            <input
              name="ogImageUrl"
              defaultValue="https://hoichoamthuc.vercel.app/images/og-cover-2027-v2.jpg"
              className="mt-1 w-full border border-forest/20 px-3 py-2 font-mono text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase">
            Meta Title *
          </label>
          <input
            name="metaTitle"
            required
            defaultValue={`${SITE_CONFIG.fullTitle} | ${SITE_CONFIG.theme}`}
            className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase">
            Meta Description
          </label>
          <textarea
            name="metaDescription"
            rows={2}
            defaultValue="Hội chợ Ẩm thực Thuần chay GENKAN VEGAN — VEGAN FOOD FAIR 2027 tại Quảng Trị."
            className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="cursor-pointer bg-forest px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
        >
          Lưu cấu hình SEO
        </button>
      </form>

      <div className="space-y-3 border border-forest/15 bg-white p-6 text-sm text-ink">
        <p className="font-semibold">
          Sitemap & Robots: <span className="font-mono text-xs text-forest">/sitemap.xml • /robots.txt</span>
        </p>
        {seoRows.map((row) => (
          <div
            key={row.id}
            className="border-t border-forest/10 pt-3 text-xs"
          >
            <p className="font-mono font-bold text-forest">{row.route_path}</p>
            <p className="font-semibold">{row.meta_title}</p>
            <p className="text-muted">{row.meta_description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
