import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MobileStickyCta } from "@/components/layout/MobileStickyCta";
import { PromoAnnouncementBar } from "@/components/promo/PromoAnnouncementBar";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="fixed inset-x-0 top-0 z-50">
        <PromoAnnouncementBar />
        <SiteHeader />
      </div>
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <MobileStickyCta />
    </div>
  );
}
