import { PageHeader } from "@/components/ui/PageHeader";
import { SITE_CONFIG } from "@/config/site";

export const metadata = {
  title: "Chính sách bảo mật",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pháp lý & Dữ liệu cá nhân"
        title="Chính sách bảo mật thông tin"
        description={`Áp dụng cho nền tảng sự kiện ${SITE_CONFIG.fullTitle}.`}
      />

      <section className="bg-ivory py-16">
        <div className="mx-auto max-w-3xl space-y-6 border border-forest/15 bg-white p-8 text-sm leading-relaxed text-muted sm:p-10">
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink">
              1. Mục đích thu thập thông tin
            </h2>
            <p className="mt-2">
              {SITE_CONFIG.organizer} chỉ thu thập các thông tin cần thiết phục
              vụ công tác tổ chức sự kiện Vegan Food Fair 2027: tiếp nhận đăng
              ký gian hàng, phát hành vé điện tử Buffet và quản lý an toàn cho
              người tham gia giải chạy bộ (khi cổng giải chạy được mở).
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink">
              2. Phạm vi lưu trữ & Bảo vệ dữ liệu
            </h2>
            <p className="mt-2">
              Thông tin liên hệ cá nhân và liên hệ khẩn cấp không bao giờ được
              công khai trên website. Dữ liệu được kiểm soát truy cập theo vai
              trò (RBAC) và chỉ lưu trữ trong thời gian phục vụ công tác tổ
              chức, đối soát và hậu kiểm sự kiện.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink">
              3. Liên hệ hỗ trợ dữ liệu
            </h2>
            <p className="mt-2">
              Mọi yêu cầu chỉnh sửa hoặc xóa thông tin cá nhân vui lòng liên hệ{" "}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-medium text-forest underline"
              >
                {SITE_CONFIG.contact.email}
              </a>{" "}
              hoặc hotline {SITE_CONFIG.contact.hotlines.join(" – ")}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
