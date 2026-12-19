import { PageHeader } from "@/components/ui/PageHeader";
import { SITE_CONFIG } from "@/config/site";

export const metadata = {
  title: "Điều khoản tham gia",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Quy định chung"
        title="Điều khoản tham gia sự kiện"
        description={`Quy định dành cho khách tham quan, đơn vị gian hàng và người tham dự ${SITE_CONFIG.eventName}.`}
      />

      <section className="bg-ivory py-16">
        <div className="mx-auto max-w-3xl space-y-6 border border-forest/15 bg-white p-8 text-sm leading-relaxed text-muted sm:p-10">
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink">
              1. Quy định tham quan chung
            </h2>
            <p className="mt-2">{SITE_CONFIG.admission}</p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink">
              2. Thông tin dự kiến & Cập nhật
            </h2>
            <p className="mt-2">
              Các thông tin gắn nhãn &ldquo;Dự kiến&rdquo; (chẳng hạn chương trình
              Đêm hội ngộ xanh, danh sách gian hàng chưa đối chiếu, chính sách
              đối tác) có thể được Ban Tổ chức điều chỉnh trước ngày khai mạc và
              sẽ được cập nhật công khai trên website.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink">
              3. Quy định vé điện tử Buffet
            </h2>
            <p className="mt-2">
              Vé điện tử chỉ được phát hành sau khi thanh toán được xác nhận hợp
              lệ. Mỗi mã QR tương ứng với một lượt check-in duy nhất.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
