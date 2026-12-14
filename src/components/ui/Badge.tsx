import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "tentative" | "forest" | "gold" | "ivory";
  className?: string;
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  tentative:
    "border border-gold/60 bg-gold/15 text-ink",
  forest:
    "border border-forest/20 bg-forest text-white",
  gold:
    "border border-gold bg-gold text-ink",
  ivory:
    "border border-forest/20 bg-ivory text-forest",
};

export function Badge({
  children,
  variant = "tentative",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
