import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { GallerySection } from "@/components/sections/GallerySection";
import { OfficialPublicationsSection } from "@/components/sections/OfficialPublicationsSection";

export const metadata: Metadata = {
  title: "Thư viện & Ấn phẩm chính thức của lễ hội",
  description:
    "Poster thực đơn Đại tiệc Buffet Thuần chay, bảng giá vé 129.000 / 59.000 VNĐ, mẫu vé người lớn – trẻ em và hình ảnh minh họa Vegan Food Fair 2027.",
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tư liệu & Ấn phẩm lễ hội"
        title="Ấn phẩm chính thức & Thư viện hình ảnh"
        description="Bộ 04 ấn phẩm công bố chính thức từ Ban Tổ chức GENKAN VEGAN và các ảnh concept minh họa không gian lễ hội."
      />

      <section className="border-b border-border-green bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-sage">
                Tài liệu công bố chính thức
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
                Ấn phẩm chính thức của lễ hội
              </h2>
            </div>
            <Link
              href="/dat-ve"
              className="text-xs font-bold uppercase tracking-wider text-heading hover:underline"
            >
              Xem giá vé & đặt vé →
            </Link>
          </div>
          <OfficialPublicationsSection />
        </div>
      </section>

      <section className="bg-surface-green py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-sage">
              Không gian & Hoạt động minh họa
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
              Thư viện hình ảnh concept
            </h2>
          </div>
          <GallerySection />
        </div>
      </section>
    </>
  );
}
