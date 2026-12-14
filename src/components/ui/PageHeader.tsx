import { Badge } from "@/components/ui/Badge";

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
    <section className="border-b border-forest/10 bg-forest-dark pt-32 pb-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            {eyebrow}
          </span>
          {isTentative && (
            <Badge
              variant="tentative"
              className="border-gold/50 bg-gold/20 text-gold"
            >
              Thông tin dự kiến
            </Badge>
          )}
        </div>
        <h1 className="mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/80 sm:text-base">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
