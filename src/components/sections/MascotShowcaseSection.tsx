"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Expand } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

export function MascotShowcaseSection() {
  const [posterOpen, setPosterOpen] = useState(false);

  return (
    <section className="border-y border-border-green bg-surface-green py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <button
            type="button"
            onClick={() => setPosterOpen(true)}
            className="group block w-full cursor-pointer rounded-2xl border-2 border-border-gold bg-white p-3 text-left shadow-sm transition-colors hover:border-gold focus-visible:outline-2 focus-visible:outline-forest"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-cream">
              <Image
                src="/images/official/official-adult-ticket.webp"
                alt="Linh vật sự kiện Lộc Lọc trên ấn phẩm chính thức Vegan Food Fair 2027"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-contain"
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-xs text-muted">
              <span>Hình ảnh linh vật Lộc Lọc trên ấn phẩm chính thức</span>
              <span className="inline-flex items-center gap-1 font-bold text-heading">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                Xem lớn
              </span>
            </div>
          </button>
        </div>

        <div className="lg:col-span-7">
          <Badge variant="gold">Linh vật sự kiện chính thức</Badge>
          <h2 className="mt-4 font-serif text-3xl font-bold text-heading sm:text-4xl">
            Linh vật Lộc Lọc — Đồng hành suốt lễ hội
          </h2>
          <p className="mt-2 font-serif text-lg italic text-sage">
            &ldquo;Chiếc bánh nhỏ, khát vọng xanh&rdquo;
          </p>
          <p className="mt-5 text-base leading-relaxed text-ink">
            <strong>Lộc Lọc</strong> là linh vật chính thức xuất hiện xuyên suốt
            trên poster thực đơn, bảng giá vé, mẫu vé người lớn – trẻ em và khu
            vực check-in của Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027
            tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            Do hình ảnh linh vật hiện nằm lồng trong poster chính thức, bộ file
            PNG/SVG tách nền độc lập của Lộc Lọc đang chờ Ban Tổ chức bổ sung để
            hiển thị rõ nét hơn.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/dat-ve"
              className="btn-primary-gold inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.12em]"
            >
              Đặt vé Buffet
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/buffet-thuan-chay"
              className="btn-secondary-green inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.12em]"
            >
              Khám phá thực đơn
            </Link>
          </div>
        </div>
      </div>

      <ImageLightbox
        items={[
          {
            id: "mascot-official-ticket",
            title: "Linh vật Lộc Lọc trên ấn phẩm chính thức",
            subtitle: "Chiếc bánh nhỏ, khát vọng xanh",
            description:
              "Xuất hiện tại góc phải trên mẫu vé Đại tiệc Buffet Thuần chay và poster chính thức của Vegan Food Fair 2027.",
            imageSrc: "/images/official/official-adult-ticket.webp",
            imageAlt:
              "Linh vật sự kiện Lộc Lọc trên mẫu vé chính thức Vegan Food Fair 2027",
            width: 1024,
            height: 537,
          },
        ]}
        activeIndex={posterOpen ? 0 : null}
        onClose={() => setPosterOpen(false)}
        onNavigate={() => {}}
      />
    </section>
  );
}
