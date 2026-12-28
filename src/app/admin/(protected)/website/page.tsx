import Link from "next/link";
import { Layout, FileText, Menu, Search } from "lucide-react";
import { requireStaffRole } from "@/lib/permissions/rbac";

const CMS_MODULES = [
  {
    title: "Trang chủ (Homepage)",
    desc: "Cấu hình nội dung Hero, Câu chuyện, Buffet hơn 40 món và Linh vật Lộc Lọc.",
    href: "/admin/website/homepage",
    icon: Layout,
  },
  {
    title: "Trang nội dung (Pages)",
    desc: "Quản lý các trang giới thiệu, chính sách bảo mật và điều khoản.",
    href: "/admin/website/pages",
    icon: FileText,
  },
  {
    title: "Điều hướng (Navigation)",
    desc: "Chỉnh sửa menu Header & Footer của website công khai.",
    href: "/admin/website/navigation",
    icon: Menu,
  },
  {
    title: "Tối ưu SEO & Open Graph",
    desc: "Quản lý Meta Title, Description và ảnh chia sẻ mạng xã hội.",
    href: "/admin/website/seo",
    icon: Search,
  },
];

export default async function AdminWebsitePage() {
  await requireStaffRole(["admin", "content_editor"]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Quản trị Website (CMS)
        </h1>
        <p className="mt-1 text-sm text-muted">
          Quản lý nội dung hiển thị trên website công khai mà không làm thay đổi
          giao diện thiết kế.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {CMS_MODULES.map((m) => {
          const Icon = m.icon;
          return (
            <Link
              key={m.href}
              href={m.href}
              className="flex items-start gap-4 border border-forest/15 bg-white p-6 text-ink transition-colors hover:border-forest"
            >
              <Icon className="mt-1 h-6 w-6 shrink-0 text-forest" />
              <div>
                <h2 className="font-serif text-xl font-semibold">{m.title}</h2>
                <p className="mt-1 text-xs text-muted">{m.desc}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
