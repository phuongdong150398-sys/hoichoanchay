import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { GallerySection } from "@/components/sections/GallerySection";
import { OfficialPublicationsSection } from "@/components/sections/OfficialPublicationsSection";

export const metadata: Metadata = {
  title: "Thư viện Hình ảnh & Ấn phẩm chính thức | Vegan Food Fair 2027",
  description:
    "Ấn phẩm chính thức (thực đơn Buffet hơn 40 món, bảng giá vé, mẫu vé người lớn & trẻ em), ảnh công tác chuẩn bị, ẩm thực, văn hóa nghệ thuật và hoạt động cộng đồng.",
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tư liệu & Ấn phẩm lễ hội"
        title="Thư viện Hình ảnh & Ấn phẩm chính thức"
        description="Phân tách rõ giữa Ấn phẩm công bố chính thức, Ảnh concept minh họa trước sự kiện và Ảnh thực tế sẽ được cập nhật khi lễ hội diễn ra."
      />

      <section className="border-b border-border-green bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-sage">
                Phân mục 01 • Tài liệu chính thức
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
                Ấn phẩm chính thức của lễ hội
              </h2>
            </div>
            <Link
              href="/dat-ve"
              className="text-xs font-bold uppercase tracking-wider text-heading hover:underline"
            >
              Xem giá vé & ưu đãi →
            </Link>
          </div>
          <OfficialPublicationsSection />

          <div className="mt-8 flex items-start gap-2.5 rounded-r-xl border-l-4 border-gold bg-cream px-4 py-3 text-xs leading-relaxed text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
            <p>
              Poster tổng quan sáu hoạt động (fbid 1733779362095692), Poster ưu
              đãi Mua 5 tặng 1 (fbid 1731347369005558) và ảnh Sơ đồ mặt bằng từ
              Fanpage đang chờ Ban Tổ chức bổ sung file gốc để hiển thị đồng bộ
              tại mục này.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-green py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-sage">
              Phân mục 02 • Công tác chuẩn bị, Ẩm thực, Văn hóa & Cộng đồng
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
              Hình ảnh minh họa theo chủ đề
            </h2>
            <p className="mt-2 text-xs text-muted">
              Các hình ảnh bên dưới được gắn nhãn rõ ràng là Ảnh concept minh họa
              trước sự kiện; hình ảnh thực tế tại Bảo tàng Quảng Trị sẽ được cập
              nhật trong thời gian diễn ra hội chợ (31/12/2026 – 02/01/2027).
            </p>
          </div>
          <GallerySection showFilters />
        </div>
      </section>
    </>
  );
}
