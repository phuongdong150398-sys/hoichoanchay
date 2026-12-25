import { PageHeader } from "@/components/ui/PageHeader";
import { InteractiveBoothMap } from "@/components/booths/InteractiveBoothMap";
import { getBooths } from "@/lib/data/event-queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Sơ đồ gian hàng tương tác",
  description:
    "Sơ đồ gian hàng Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027 tại khu vực Bảo tàng Quảng Trị, đường Quang Trung.",
};

export default async function BoothMapPage() {
  const booths = await getBooths();
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://hoichoamthuc.vercel.app";

  return (
    <>
      <PageHeader
        eyebrow="Khu vực Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới"
        title="Sơ đồ Gian hàng Hội chợ"
        description="Nhấn vào từng gian hàng (3 × 3 m) để xem trạng thái, thông tin công khai, mã QR riêng và gửi yêu cầu đăng ký gian hàng."
        isTentative
      />

      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InteractiveBoothMap booths={booths} siteUrl={siteUrl} />
        </div>
      </section>
    </>
  );
}
