"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  BarChart3,
  ClipboardList,
  FilePlus2,
  Ticket,
  QrCode,
  Users2,
  Sparkles,
  CalendarDays,
  Store,
  Handshake,
  Globe,
  ImageIcon,
  Bell,
  Users,
  ShieldCheck,
  Settings,
  History,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
  Moon,
  ChevronRight,
  Menu,
  X,
  ShoppingBag,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  ROLE_LABELS,
  type StaffRole,
  type StaffSession,
} from "@/lib/permissions/roles";
import { AdminToastProvider } from "@/components/admin/AdminToast";
import { cn } from "@/lib/utils/cn";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: StaffRole[];
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const ADMIN_GROUPS: NavGroup[] = [
  {
    title: "Điều hành",
    items: [
      {
        label: "Tổng quan",
        href: "/admin",
        icon: LayoutDashboard,
        roles: [
          "admin",
          "content_editor",
          "registration_manager",
          "payment_manager",
          "checkin_staff",
        ],
      },
      {
        label: "Phân tích",
        href: "/admin/analytics",
        icon: BarChart3,
        roles: ["admin", "registration_manager", "payment_manager"],
      },
    ],
  },
  {
    title: "Đăng ký & Vé QR",
    items: [
      {
        label: "Hồ sơ đăng ký",
        href: "/admin/registrations",
        icon: ClipboardList,
        roles: ["admin", "registration_manager", "payment_manager"],
      },
      {
        label: "Form Builder",
        href: "/admin/forms",
        icon: FilePlus2,
        roles: ["admin", "registration_manager"],
      },
      {
        label: "Vé QR sự kiện",
        href: "/admin/tickets",
        icon: Ticket,
        roles: ["admin", "registration_manager", "payment_manager", "checkin_staff"],
      },
      {
        label: "Check-in QR",
        href: "/admin/check-in",
        icon: QrCode,
        roles: ["admin", "checkin_staff"],
      },
      {
        label: "Khách tham dự",
        href: "/admin/participants",
        icon: Users2,
        roles: ["admin", "registration_manager", "checkin_staff"],
      },
      {
        label: "Đơn Buffet",
        href: "/admin/buffet/orders",
        icon: ShoppingBag,
        roles: ["admin", "payment_manager"],
      },
    ],
  },
  {
    title: "Sự kiện & Nội dung",
    items: [
      {
        label: "Hoạt động",
        href: "/admin/activities",
        icon: Sparkles,
        roles: ["admin", "content_editor"],
      },
      {
        label: "Lịch trình",
        href: "/admin/schedule",
        icon: CalendarDays,
        roles: ["admin", "content_editor"],
      },
      {
        label: "Gian hàng",
        href: "/admin/exhibitors",
        icon: Store,
        roles: ["admin", "registration_manager"],
      },
      {
        label: "Sơ đồ gian hàng",
        href: "/admin/booth-map",
        icon: Store,
        roles: ["admin", "registration_manager", "content_editor"],
      },
      {
        label: "Đối tác",
        href: "/admin/partners",
        icon: Handshake,
        roles: ["admin", "content_editor"],
      },
      {
        label: "Quản trị Website",
        href: "/admin/website",
        icon: Globe,
        roles: ["admin", "content_editor"],
      },
      {
        label: "Thư viện Media",
        href: "/admin/media",
        icon: ImageIcon,
        roles: ["admin", "content_editor"],
      },
    ],
  },
  {
    title: "Hệ thống",
    items: [
      {
        label: "Thông báo",
        href: "/admin/notifications",
        icon: Bell,
        roles: [
          "admin",
          "content_editor",
          "registration_manager",
          "payment_manager",
          "checkin_staff",
        ],
      },
      {
        label: "Nhân sự",
        href: "/admin/users",
        icon: Users,
        roles: ["admin"],
      },
      {
        label: "Vai trò & Quyền",
        href: "/admin/roles",
        icon: ShieldCheck,
        roles: ["admin"],
      },
      {
        label: "Cài đặt",
        href: "/admin/settings",
        icon: Settings,
        roles: ["admin"],
      },
      {
        label: "Nhật ký Audit",
        href: "/admin/audit-logs",
        icon: History,
        roles: ["admin"],
      },
    ],
  },
];

const BREADCRUMB_MAP: Record<string, string> = {
  admin: "Quản trị",
  analytics: "Phân tích",
  registrations: "Hồ sơ đăng ký",
  forms: "Form Builder",
  tickets: "Vé QR",
  "check-in": "Check-in QR",
  participants: "Khách tham dự",
  activities: "Hoạt động",
  schedule: "Lịch trình",
  exhibitors: "Gian hàng",
  "booth-map": "Sơ đồ gian hàng",
  partners: "Đối tác",
  website: "Website CMS",
  homepage: "Trang chủ",
  pages: "Trang con",
  navigation: "Điều hướng",
  seo: "SEO",
  media: "Media",
  notifications: "Thông báo",
  users: "Nhân sự",
  roles: "Vai trò",
  settings: "Cài đặt",
  "audit-logs": "Nhật ký Audit",
  buffet: "Buffet",
  orders: "Đơn hàng",
  runners: "Yoga Cộng Đồng",
  content: "Nội dung",
};

export function AdminShell({
  session,
  children,
}: {
  session: StaffSession;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("vff_admin_dark");
    if (saved === "1") setDarkMode(true);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setNotifOpen(false);
    setProfileOpen(false);
  }, [pathname]);

  const toggleDark = () => {
    setDarkMode((prev) => {
      const next = !prev;
      window.localStorage.setItem("vff_admin_dark", next ? "1" : "0");
      return next;
    });
  };

  const handleLogout = async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  };

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/admin/registrations?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const segments = pathname.split("/").filter(Boolean);

  return (
    <AdminToastProvider>
      <div
        className={cn(
          "flex min-h-screen transition-colors",
          darkMode ? "bg-[#0F1E17] text-ivory" : "bg-ivory text-ink"
        )}
      >
        {/* Desktop Sidebar */}
        <aside
          className={cn(
            "hidden shrink-0 flex-col justify-between border-r border-gold/20 bg-forest-dark text-ivory transition-all duration-200 lg:flex",
            collapsed ? "w-20" : "w-64"
          )}
        >
          <div className="flex flex-col overflow-y-auto">
            <div className="flex h-16 items-center justify-between border-b border-ivory/15 px-4">
              {!collapsed && (
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                    GENKAN VEGAN
                  </p>
                  <p className="font-serif text-base font-semibold text-white">
                    Admin System
                  </p>
                </div>
              )}
              <button
                type="button"
                onClick={() => setCollapsed((p) => !p)}
                aria-label={collapsed ? "Mở rộng thanh bên" : "Thu gọn thanh bên"}
                className="cursor-pointer p-1.5 text-ivory/75 hover:bg-forest hover:text-white"
              >
                {collapsed ? (
                  <PanelLeftOpen className="h-4 w-4" />
                ) : (
                  <PanelLeftClose className="h-4 w-4" />
                )}
              </button>
            </div>

            <nav aria-label="Menu quản trị" className="space-y-4 p-3">
              {ADMIN_GROUPS.map((group) => {
                const visibleItems = group.items.filter(
                  (item) =>
                    session.roles.includes("admin") ||
                    item.roles.some((r) => session.roles.includes(r))
                );
                if (visibleItems.length === 0) return null;

                return (
                  <div key={group.title}>
                    {!collapsed && (
                      <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold/75">
                        {group.title}
                      </p>
                    )}
                    <div className="space-y-0.5">
                      {visibleItems.map((item) => {
                        const Icon = item.icon;
                        const active =
                          item.href === "/admin"
                            ? pathname === "/admin"
                            : pathname.startsWith(item.href);
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            title={collapsed ? item.label : undefined}
                            className={cn(
                              "flex items-center gap-3 px-3 py-2 text-xs font-medium transition-colors",
                              active
                                ? "bg-forest text-gold font-semibold border-l-2 border-gold"
                                : "text-ivory/80 hover:bg-forest/50 hover:text-white"
                            )}
                          >
                            <Icon className="h-4 w-4 shrink-0" />
                            {!collapsed && <span className="truncate">{item.label}</span>}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </nav>
          </div>

          <div className="border-t border-ivory/15 p-3">
            {!collapsed && (
              <div className="mb-2 px-1">
                <p className="truncate text-xs font-semibold text-white">
                  {session.fullName}
                </p>
                <p className="truncate text-[11px] text-ivory/60">
                  {ROLE_LABELS[session.roles[0] ?? "checkin_staff"]}
                </p>
              </div>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full cursor-pointer items-center justify-center gap-2 border border-ivory/25 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-ivory hover:bg-forest"
            >
              <LogOut className="h-3.5 w-3.5 shrink-0" />
              {!collapsed && <span>Đăng xuất</span>}
            </button>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-black/50"
              onClick={() => setMobileOpen(false)}
            />
            <aside className="relative z-10 flex w-72 flex-col justify-between bg-forest-dark text-ivory overflow-y-auto">
              <div>
                <div className="flex h-16 items-center justify-between border-b border-ivory/15 px-4">
                  <span className="font-serif text-lg font-semibold text-gold">
                    GENKAN VEGAN
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Đóng menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <nav className="space-y-4 p-3">
                  {ADMIN_GROUPS.map((group) => (
                    <div key={group.title}>
                      <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-gold/75">
                        {group.title}
                      </p>
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-center gap-3 px-3 py-2 text-sm text-ivory/85 hover:bg-forest"
                          >
                            <Icon className="h-4 w-4" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  ))}
                </nav>
              </div>
            </aside>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header
            className={cn(
              "sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b px-4 sm:px-6",
              darkMode
                ? "border-gold/15 bg-[#163326] text-ivory"
                : "border-forest/10 bg-white text-ink"
            )}
          >
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Mở menu quản trị"
                className="p-2 lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>

              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 text-xs sm:flex">
                {segments.map((seg, idx) => {
                  const href = "/" + segments.slice(0, idx + 1).join("/");
                  const label = BREADCRUMB_MAP[seg] ?? seg;
                  const isLast = idx === segments.length - 1;
                  return (
                    <span key={href} className="flex items-center gap-1.5">
                      {idx > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-45" />}
                      {isLast ? (
                        <span className="font-semibold text-forest dark:text-gold">
                          {label}
                        </span>
                      ) : (
                        <Link href={href} className="opacity-70 hover:opacity-100">
                          {label}
                        </Link>
                      )}
                    </span>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {/* Global Search */}
              <form onSubmit={handleGlobalSearch} className="hidden md:flex items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-50" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm mã đăng ký, SĐT..."
                    className={cn(
                      "w-56 border py-1.5 pl-8 pr-3 text-xs focus:outline-none",
                      darkMode
                        ? "border-gold/25 bg-forest-dark text-white placeholder:text-ivory/50"
                        : "border-forest/20 bg-ivory/50 text-ink"
                    )}
                  />
                </div>
              </form>

              {/* Light / Dark Mode Toggle */}
              <button
                type="button"
                onClick={toggleDark}
                aria-label={darkMode ? "Chuyển giao diện sáng" : "Chuyển giao diện tối"}
                className="cursor-pointer border border-forest/15 p-2 hover:bg-beige/40"
              >
                {darkMode ? (
                  <Sun className="h-4 w-4 text-gold" />
                ) : (
                  <Moon className="h-4 w-4 text-forest" />
                )}
              </button>

              {/* Notification Center */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((p) => !p)}
                  aria-label="Trung tâm thông báo"
                  className="cursor-pointer border border-forest/15 p-2 hover:bg-beige/40"
                >
                  <Bell className="h-4 w-4" />
                </button>
                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-72 border border-forest/15 bg-white p-4 text-ink shadow-xl">
                    <div className="flex items-center justify-between border-b border-forest/10 pb-2">
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        Thông báo hệ thống
                      </span>
                      <Link
                        href="/admin/notifications"
                        className="text-[11px] font-semibold text-forest hover:underline"
                      >
                        Xem tất cả
                      </Link>
                    </div>
                    <p className="py-4 text-xs text-muted">
                      Chưa có thông báo mới từ Supabase.
                    </p>
                  </div>
                )}
              </div>

              {/* User Profile Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((p) => !p)}
                  className="flex cursor-pointer items-center gap-2 border border-forest/15 px-3 py-1.5 text-xs font-semibold"
                >
                  <span className="hidden sm:inline max-w-[120px] truncate">
                    {session.fullName}
                  </span>
                  <span className="inline-flex h-5 w-5 items-center justify-center bg-forest text-[10px] text-gold">
                    {session.fullName.charAt(0).toUpperCase()}
                  </span>
                </button>
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 border border-forest/15 bg-white p-2 text-xs text-ink shadow-xl">
                    <div className="border-b border-forest/10 px-3 py-2">
                      <p className="font-semibold">{session.fullName}</p>
                      <p className="truncate text-[11px] text-muted">{session.email}</p>
                    </div>
                    <Link
                      href="/"
                      className="block px-3 py-2 hover:bg-ivory"
                    >
                      Xem trang công khai
                    </Link>
                    <Link
                      href="/admin/settings"
                      className="block px-3 py-2 hover:bg-ivory"
                    >
                      Cài đặt hệ thống
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="block w-full cursor-pointer px-3 py-2 text-left font-semibold text-red-700 hover:bg-red-50"
                    >
                      Đăng xuất
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </AdminToastProvider>
  );
}
