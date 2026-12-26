import { cn } from "@/utils/cn";

/**
 * Clean, RTL-safe brand badges for the confirmed payment methods:
 * مدى (Mada) and Visa. Avoids SVG <text> so Chromium RTL mode never clips glyphs.
 */
export function PaymentBadges({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const cardBase =
    variant === "dark"
      ? "border-white/15 bg-white shadow-[0_6px_18px_-6px_rgba(0,0,0,0.45)]"
      : "border-surface-border bg-white shadow-[0_1px_3px_rgba(27,32,33,0.06)] hover:border-surface-border-strong";

  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {/* Mada */}
      <div
        className={cn(
          "relative inline-flex h-11 items-center gap-2.5 overflow-hidden rounded-xl border px-3.5 transition-colors",
          cardBase
        )}
        aria-label="الدفع عبر مدى"
      >
        <span className="inline-flex items-center gap-2" dir="ltr">
          <svg
            width="22"
            height="18"
            viewBox="0 0 22 18"
            fill="none"
            className="h-[18px] w-[22px] shrink-0"
            aria-hidden="true"
          >
            <rect x="0" y="0" width="9.5" height="18" rx="2.5" fill="#004C97" />
            <rect x="12.5" y="0" width="9.5" height="18" rx="2.5" fill="#00A651" />
          </svg>
          <span className="text-[15px] font-extrabold leading-none tracking-[-0.02em] text-[#1B2021]">
            mada
          </span>
        </span>
        <span className="h-4 w-px bg-surface-border" aria-hidden="true" />
        <span className="text-xs font-bold leading-none text-brand-charcoal-dark">
          مدى
        </span>
      </div>

      {/* Visa */}
      <div
        className={cn(
          "relative inline-flex h-11 items-center justify-center overflow-hidden rounded-xl border px-5 transition-colors",
          cardBase
        )}
        aria-label="الدفع عبر Visa"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#1A1F71] via-[#1A1F71] to-[#F7B600]"
        />
        <span
          dir="ltr"
          className="inline-flex items-start font-sans text-[19px] font-black italic leading-none tracking-[-0.04em] text-[#1A1F71]"
        >
          <span
            aria-hidden="true"
            className="mr-[-2px] mt-[1px] inline-block h-[7px] w-[7px] rounded-tl-[2px] border-l-[3px] border-t-[3px] border-[#F7B600]"
          />
          <span>VISA</span>
        </span>
      </div>
    </div>
  );
}
