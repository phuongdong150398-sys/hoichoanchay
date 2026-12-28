import { PageHeader } from "@/components/ui/PageHeader";
import { ScheduleInteractive } from "@/components/sections/ScheduleInteractive";
import { getScheduleDays } from "@/lib/data/event-queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Lịch trình Lễ khai mạc Vegan Food Fair 2027 tại Quảng Trị",
  description:
    "Lịch trình chính thức 03 ngày Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027: Lễ Khai Mạc 31/12/2026 từ 17h30 (Nghi thức Thắp sáng thịnh vượng lúc 18h45), Ngày 02 (01/01) và Ngày 03 (02/01/2027) tại Bảo tàng Quảng Trị.",
  keywords: [
    "Lễ khai mạc Vegan Food Fair 2027",
    "Lịch trình Hội chợ Ẩm thực Thuần chay",
    "Nghi thức Thắp sáng thịnh vượng",
    "Bánh bột lọc Quảng Bình – Quảng Trị",
  ],
  alternates: {
    canonical: "/lich-trinh",
  },
};

export default async function SchedulePage() {
  const days = await getScheduleDays();

  return (
    <>
      <PageHeader
        eyebrow="31/12/2026 – 02/01/2027 • Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới"
        title="Hành trình trải nghiệm 3 ngày"
        description="Gieo Mầm (31/12) — Lan Tỏa (01/01) — Kết Nối (02/01) • Khởi đầu xanh – Lan tỏa yêu thương"
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScheduleInteractive days={days} defaultView="columns" />
        </div>
      </section>
    </>
  );
}
