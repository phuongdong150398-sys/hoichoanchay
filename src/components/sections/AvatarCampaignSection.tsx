import Image from "next/image";
import { ArrowRight, ExternalLink, Info, Sparkles } from "lucide-react";
import { AVATAR_CAMPAIGN } from "@/data/avatar-campaign";
import { MASCOT_OFFICIAL } from "@/data/branding";

export function AvatarCampaignSection() {
  const hasOfficialUrl = Boolean(AVATAR_CAMPAIGN.khunghinhUrl);

  return (
    <section
      id="thay-avatar"
      className="border-t border-border-green bg-cream py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl border-2 border-border-gold bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
          {/* Frame Preview (Mobile Top, Desktop Left) */}
          <div className="lg:col-span-5">
            {AVATAR_CAMPAIGN.frameImageSrc ? (
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border-2 border-border-gold bg-cream">
                <Image
                  src={AVATAR_CAMPAIGN.frameImageSrc}
                  alt={AVATAR_CAMPAIGN.frameImageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain"
                />
              </div>
            ) : (
              <div className="flex aspect-square flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border-gold bg-surface-green/70 p-6 text-center">
                <div className="relative h-44 w-44">
                  <Image
                    src={MASCOT_OFFICIAL.officialStandaloneSrc}
                    alt={MASCOT_OFFICIAL.altStandalone}
                    fill
                    loading="lazy"
                    sizes="176px"
                    className="object-contain"
                  />
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border-gold bg-gold-soft px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-forest-dark">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Đang chờ ảnh khung Avatar chính thức
                </span>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted">
                  Khung ảnh đại diện sẽ được hiển thị ngay khi Ban Tổ chức cập
                  nhật đường dẫn mẫu trên Khunghinh.net.
                </p>
              </div>
            )}
          </div>

          {/* Content & Guide (Mobile Bottom, Desktop Right) */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-gold bg-gold-soft px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-forest-dark">
              Chiến dịch cộng đồng • Vegan Food Fair 2027
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-heading sm:text-4xl">
              {AVATAR_CAMPAIGN.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink">
              {AVATAR_CAMPAIGN.description}
            </p>

            {/* 4-Step Guide */}
            <div
              id="huong-dan-avatar"
              className="mt-6 rounded-2xl border border-border-green bg-surface-green/60 p-5"
            >
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-sage">
                {AVATAR_CAMPAIGN.secondaryLabel}
              </p>
              <ol className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {AVATAR_CAMPAIGN.steps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 rounded-xl bg-white p-3 text-xs leading-relaxed text-ink shadow-2xs sm:text-sm"
                  >
                    <span className="bg-brand-gradient flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-ivory">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {hasOfficialUrl && AVATAR_CAMPAIGN.khunghinhUrl ? (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={AVATAR_CAMPAIGN.khunghinhUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-gold inline-flex items-center gap-2 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em]"
                >
                  {AVATAR_CAMPAIGN.ctaLabel}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="#huong-dan-avatar"
                  className="btn-secondary-green inline-flex items-center gap-2 px-5 py-3.5 text-xs uppercase tracking-[0.14em]"
                >
                  {AVATAR_CAMPAIGN.secondaryLabel}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-border-gold bg-gold-soft/60 p-4 text-xs leading-relaxed text-forest-dark sm:text-sm">
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>
                  <strong>Trạng thái:</strong> {AVATAR_CAMPAIGN.pendingStatusNote}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
