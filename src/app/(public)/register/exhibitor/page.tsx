import { PageHeader } from "@/components/ui/PageHeader";
import { ExhibitorForm } from "@/components/forms/ExhibitorForm";

export const metadata = {
  title: "Đăng ký gian hàng",
  description:
    "Đăng ký tham gia gian hàng ẩm thực thuần chay, đặc sản OCOP và sản phẩm xanh tại Vegan Food Fair 2027.",
};

export default function RegisterExhibitorPage() {
  return (
    <>
      <PageHeader
        eyebrow="30 Gian hàng dự kiến"
        title="Đăng ký Gian hàng"
        description="Dành cho các đơn vị ẩm thực thuần chay, nông sản sạch, đặc sản Quảng Trị, sản phẩm OCOP và thương hiệu tiêu dùng xanh."
        isTentative
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ExhibitorForm />
        </div>
      </section>
    </>
  );
}
