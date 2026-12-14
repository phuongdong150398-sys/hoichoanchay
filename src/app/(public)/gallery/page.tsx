import { PageHeader } from "@/components/ui/PageHeader";
import { GallerySection } from "@/components/sections/GallerySection";

export const metadata = {
  title: "Thư viện hình ảnh",
  description:
    "Hình ảnh các hoạt động ẩm thực thuần chay, văn hóa nghệ thuật và cộng đồng tại Vegan Food Fair 2027.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Khoảnh khắc lễ hội"
        title="Thư viện hình ảnh"
        description="Khung trưng bày tư liệu hình ảnh. Chỉ ảnh sự kiện thực tế do Ban Tổ chức cung cấp mới được gắn nhãn ảnh chính thức."
        isTentative
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GallerySection />
        </div>
      </section>
    </>
  );
}
