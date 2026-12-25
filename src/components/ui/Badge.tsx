import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "tentative" | "forest" | "gold" | "ivory" | "official";
  className?: string;
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  tentative:
    "border border-border-gold bg-gold-soft text-forest-dark",
  forest:
    "border border-forest/20 bg-forest text-ivory",
  gold:
    "bg-gold-gradient border border-gold-dark/40 text-forest-dark",
  ivory:
    "border border-border-green bg-surface-green text-heading",
  official:
    "border border-sage/35 bg-surface-green text-heading",
};

export function Badge({
  children,
  variant = "tentative",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em]",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
