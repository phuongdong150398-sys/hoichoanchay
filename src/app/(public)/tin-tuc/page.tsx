import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { OFFICIAL_NEWS_ARTICLES } from "@/data/news";
import { NewsDirectoryClient } from "@/components/news/NewsDirectoryClient";
import { PressCoverageSection } from "@/components/sections/PressCoverageSection";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Tin tức & Cập nhật chính thức | Vegan Food Fair 2027",
  description:
    "Tổng hợp tin tức chính thức về Hội chợ Ẩm thực Thuần chay 2027 tại Đồng Hới: lễ ra mắt, 06 hoạt động trọng điểm, Đại tiệc Buffet hơn 40 món, ưu đãi Mua 5 tặng 1 và sơ đồ mặt bằng.",
  alternates: {
    canonical: "/tin-tuc",
  },
};

export default function TinTucPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${SITE_CONFIG.dateRangeLabel} • ${SITE_CONFIG.organizer}`}
        title="Tin tức & Cập nhật chính thức"
        description="Thông tin biên tập chính thức từ Báo Quảng Trị, Fanpage Hội chợ Ẩm thực Thuần chay và Ban Tổ chức GENKAN VEGAN."
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <NewsDirectoryClient articles={OFFICIAL_NEWS_ARTICLES} />
        </div>
      </section>

      <PressCoverageSection
        compactHeader
        eyebrow="Cơ quan báo chí chính thức"
        title="Báo chí & Truyền thông"
      />
    </>
  );
}
