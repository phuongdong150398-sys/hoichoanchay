import { PageHeader } from "@/components/ui/PageHeader";
import { ScheduleInteractive } from "@/components/sections/ScheduleInteractive";
import { getScheduleDays } from "@/lib/data/event-queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Hành trình trải nghiệm 3 ngày | Lịch trình",
  description:
    "Hành trình trải nghiệm 3 ngày GENKAN VEGAN — VEGAN FOOD FAIR 2027 (31/12/2026 – 02/01/2027): Gieo mầm, Lan tỏa, Kết nối.",
};

export default async function SchedulePage() {
  const days = await getScheduleDays();

  return (
    <>
      <PageHeader
        eyebrow="31/12/2026 – 02/01/2027 • Bảo tàng Quảng Trị – đường Quang Trung"
        title="Hành trình trải nghiệm 3 ngày"
        description="Khởi đầu xanh – Lan tỏa yêu thương"
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScheduleInteractive days={days} defaultView="columns" />
        </div>
      </section>
    </>
  );
}
