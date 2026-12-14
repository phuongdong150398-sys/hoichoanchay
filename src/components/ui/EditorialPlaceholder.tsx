import { cn } from "@/lib/utils/cn";
import { Camera } from "lucide-react";

interface EditorialPlaceholderProps {
  label: string;
  sublabel?: string;
  tone?: "forest" | "beige" | "ivory";
  className?: string;
  aspectClassName?: string;
}

export function EditorialPlaceholder({
  label,
  sublabel = "Tư liệu hình ảnh chính thức sẽ được Ban Tổ chức cập nhật",
  tone = "beige",
  className,
  aspectClassName = "aspect-[4/3]",
}: EditorialPlaceholderProps) {
  const toneStyles = {
    forest:
      "bg-forest-dark/90 text-ivory border-gold/30 [background-image:radial-gradient(circle_at_25%_20%,rgba(217,184,108,0.14),transparent_55%)]",
    beige:
      "bg-beige text-forest border-forest/15 [background-image:radial-gradient(circle_at_80%_20%,rgba(36,77,56,0.08),transparent_55%)]",
    ivory:
      "bg-ivory text-forest border-forest/15 [background-image:radial-gradient(circle_at_20%_80%,rgba(111,149,105,0.12),transparent_55%)]",
  }[tone];

  return (
    <div
      className={cn(
        "relative flex flex-col justify-between overflow-hidden border p-6 sm:p-8",
        "before:pointer-events-none before:absolute before:inset-2 before:border before:border-current/15",
        aspectClassName,
        toneStyles,
        className
      )}
    >
      <div className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] opacity-80">
        <span>GENKAN VEGAN • QUẢNG TRỊ 2027</span>
        <Camera className="h-4 w-4" aria-hidden="true" />
      </div>

      <div className="relative z-10 my-auto py-4">
        <p className="font-serif text-2xl font-semibold leading-snug sm:text-3xl">
          {label}
        </p>
      </div>

      <div className="relative z-10 border-t border-current/15 pt-3 text-xs leading-relaxed opacity-80">
        {sublabel}
      </div>
    </div>
  );
}
