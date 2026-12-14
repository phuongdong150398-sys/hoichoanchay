import { PageHeader } from "@/components/ui/PageHeader";
import { BuffetOrderForm } from "@/components/forms/BuffetOrderForm";

export const metadata = {
  title: "Đăng ký mua vé Buffet Thuần chay 40 món",
  description:
    "Đặt vé Đại tiệc Buffet Thuần chay 40 món diễn ra tối 02/01/2027 tại Vegan Food Fair 2027.",
};

export default function RegisterBuffetPage() {
  return (
    <>
      <PageHeader
        eyebrow="16h00 – 20h00 | 02/01/2027"
        title="Đăng ký mua vé Buffet Thuần chay 40 món"
        description="Hương vị xanh – Lan tỏa yêu thương. Vé điện tử gắn mã QR riêng cho từng vé sau khi thanh toán được xác nhận."
        isTentative
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <BuffetOrderForm />
        </div>
      </section>
    </>
  );
}
