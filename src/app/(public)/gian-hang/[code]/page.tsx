import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin, Maximize } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getBoothByCode } from "@/lib/data/event-queries";
import { BOOTH_STATUS_META } from "@/data/booth-map";
import { QRDisplay } from "@/components/ticketing/QRDisplay";

export const dynamic = "force-dynamic";

export default async function BoothDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const booth = await getBoothByCode(code);
  if (!booth) {
    notFound();
  }

  const meta = BOOTH_STATUS_META[booth.status];
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://hoichoamthuc.vercel.app";
  const boothUrl = `${siteUrl}/gian-hang/${booth.boothCode}`;

  return (
    <>
      <PageHeader
        eyebrow={`Nhóm ${booth.boothGroup} • Sơ đồ Gian hàng`}
        title={`Gian hàng ${booth.boothCode}`}
        description={`Kích thước tiêu chuẩn ${booth.widthM} × ${booth.depthM} m • Khu vực Bảo tàng Quảng Trị – đường Quang Trung`}
        isTentative={booth.needsVerification}
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/so-do-gian-hang"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Quay lại Sơ đồ gian hàng
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 border border-forest/15 bg-white p-7 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-3xl font-semibold text-ink">
                  Gian {booth.boothCode}
                </h2>
                <span
                  className={`border px-3 py-1 text-xs font-semibold ${meta.colorClass}`}
                >
                  {meta.label}
                </span>
              </div>

              <div className="grid gap-4 border-y border-forest/10 py-4 text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <Maximize className="h-4 w-4 text-forest" />
                  <span>
                    Diện tích: <strong>{booth.widthM} × {booth.depthM} m</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-forest" />
                  <span>Cụm gian hàng {booth.boothGroup}</span>
                </div>
              </div>

              {booth.statusNote && (
                <p className="border-l-2 border-gold bg-ivory p-3.5 text-xs text-muted">
                  {booth.statusNote}
                </p>
              )}

              {booth.isPublicProfile && booth.publicName ? (
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase text-sage">
                    {booth.publicCategory || "Sản phẩm trưng bày"}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold">
                    {booth.publicName}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {booth.publicDescription}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-muted">
                  Đơn vị đăng ký và danh mục sản phẩm cho gian hàng{" "}
                  <strong>{booth.boothCode}</strong> chưa được công bố công
                  khai hoặc đang chờ xác nhận từ Ban Tổ chức.
                </p>
              )}

              {(booth.status === "available" || booth.status === "pending") && (
                <Link
                  href={`/register/exhibitor?booth=${encodeURIComponent(
                    booth.boothCode
                  )}`}
                  className="inline-flex items-center gap-2 bg-forest px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-forest-dark"
                >
                  Đăng ký gian hàng {booth.boothCode}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>

            <div className="flex flex-col items-center justify-center border border-forest/15 bg-white p-7 lg:col-span-5">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-forest">
                Quét mã QR truy cập gian {booth.boothCode}
              </p>
              <QRDisplay
                qrToken={boothUrl}
                ticketCode={`GIAN-${booth.boothCode}`}
              />
              <p className="mt-3 break-all text-center font-mono text-[11px] text-muted">
                {boothUrl}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
