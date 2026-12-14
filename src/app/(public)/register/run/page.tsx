import Link from "next/link";
import { ShieldAlert, Phone, Mail, ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SITE_CONFIG } from "@/config/site";

export const metadata = {
  title: "Đăng ký Chương trình Yoga Cộng Đồng",
  description:
    "Thông tin đăng ký Chương trình Yoga Cộng Đồng ngoài trời sáng 02/01/2027 tại Vegan Food Fair 2027.",
};

export default function RegisterRunPage() {
  return (
    <>
      <PageHeader
        eyebrow="Yoga Cộng Đồng • 02/01/2027"
        title="Chương trình Yoga Cộng Đồng"
        description="Khơi nguồn năng lượng xanh — thực hành Yoga ngoài trời, kết nối hơi thở an lành và lối sống bền vững."
        isTentative
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="border border-gold/60 bg-white p-8 sm:p-10">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-gold-dark" />
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
                  Cổng đăng ký chưa mở chính thức
                </span>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                  Đang hoàn thiện lịch tập & phương án tổ chức Yoga Cộng Đồng
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Cổng đăng ký <strong>Chương trình Yoga Cộng Đồng</strong> sẽ
                  được mở công khai ngay sau khi Ban Tổ chức thống nhất các hạng
                  mục sau:
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted">
                  <li>Khung giờ tập chính thức và vị trí sân bãi tại khuôn viên sự kiện.</li>
                  <li>Huấn luyện viên hướng dẫn và nội dung bài tập phù hợp cho mọi lứa tuổi.</li>
                  <li>Quy định chuẩn bị thảm tập cá nhân, trang phục và phương án y tế/an toàn.</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-forest/10 pt-6 text-sm text-muted">
              <p className="font-medium text-ink">
                Liên hệ cập nhật thông tin Chương trình Yoga Cộng Đồng:
              </p>
              <div className="mt-3 flex flex-wrap gap-6">
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4 text-forest" />
                  {SITE_CONFIG.contact.hotlines.join(" – ")}
                </span>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2 text-forest hover:underline"
                >
                  <Mail className="h-4 w-4" />
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-forest-dark"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Quay về trang chủ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
