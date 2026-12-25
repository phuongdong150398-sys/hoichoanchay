import { Badge } from "@/components/ui/Badge";
import { LeafAccent } from "@/components/ui/HeritageOrnament";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  isTentative?: boolean;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  isTentative = false,
}: PageHeaderProps) {
  return (
    <section className="bg-brand-gradient relative overflow-hidden border-b-2 border-gold/55 pt-32 pb-16 text-ivory">
      <LeafAccent className="pointer-events-none absolute top-28 right-8 hidden h-9 w-12 opacity-60 md:block" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
            {eyebrow}
          </span>
          {isTentative && (
            <Badge
              variant="tentative"
              className="border-gold/60 bg-gold-soft/20 text-gold-light"
            >
              Thông tin dự kiến
            </Badge>
          )}
        </div>
        <h1 className="mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight text-ivory sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/85 sm:text-base">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
