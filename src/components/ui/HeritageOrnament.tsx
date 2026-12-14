import { cn } from "@/lib/utils/cn";

export function LotusDivider({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "gold";
}) {
  const strokeClass = tone === "gold" ? "text-gold" : "text-forest/45";
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center justify-center gap-4", className)}
    >
      <span className="h-px w-14 bg-current opacity-30 sm:w-24" />
      <svg
        viewBox="0 0 48 28"
        fill="none"
        className={cn("h-6 w-10", strokeClass)}
      >
        <path
          d="M24 3C21 9 20 15 24 22C28 15 27 9 24 3Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M24 22C18 19 14 14 13 8C17 9 21 13 24 22Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M24 22C30 19 34 14 35 8C31 9 27 13 24 22Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M24 23C16 23 10 20 6 15C11 15 16 17 24 23Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M24 23C32 23 38 20 42 15C37 15 32 17 24 23Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
      </svg>
      <span className="h-px w-14 bg-current opacity-30 sm:w-24" />
    </div>
  );
}

export function FestivalSeal({
  label = "THUẦN CHAY",
  sub = "2027",
  className,
}: {
  label?: string;
  sub?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "inline-flex flex-col items-center justify-center border-2 border-terracotta/80 px-2.5 py-1.5 text-center text-terracotta select-none",
        "outline outline-1 outline-offset-2 outline-terracotta/40",
        className
      )}
    >
      <span className="text-[9px] font-bold uppercase tracking-[0.2em] leading-none">
        {label}
      </span>
      <span className="mt-0.5 font-serif text-xs font-bold leading-none">
        {sub}
      </span>
    </div>
  );
}
