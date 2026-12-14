import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { SITE_CONFIG } from "@/config/site";

export default async function AdminWebsiteSeoPage() {
  await requireStaffRole(["admin", "content_editor"]);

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

      <div className="border border-forest/15 bg-white p-6 text-ink space-y-4 text-sm">
        <div>
          <p className="text-xs uppercase text-muted">Meta Title mặc định</p>
          <p className="mt-1 font-semibold">
            {SITE_CONFIG.fullTitle} | {SITE_CONFIG.theme}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase text-muted">Sitemap & Robots</p>
          <p className="mt-1 font-mono text-xs text-forest">
            /sitemap.xml • /robots.txt
          </p>
        </div>
      </div>
    </div>
  );
}
