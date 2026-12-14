import { PageHeader } from "@/components/ui/PageHeader";
import { ScheduleInteractive } from "@/components/sections/ScheduleInteractive";

export const metadata = {
  title: "Lịch trình 03 ngày sự kiện",
  description:
    "Lịch trình dự kiến 03 ngày Vegan Food Fair 2027 (31/12/2026 – 02/01/2027): Gieo mầm, Kết nối và Lan tỏa.",
};

export default function SchedulePage() {
  return (
    <>
      <PageHeader
        eyebrow="31/12/2026 – 02/01/2027"
        title="Lịch trình tổng thể 03 ngày"
        description="Theo dõi các khung giờ hoạt động, sân khấu văn nghệ và ẩm thực trong ba ngày diễn ra lễ hội."
        isTentative
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScheduleInteractive />
        </div>
      </section>
    </>
  );
}
