import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { cn } from "@/utils/cn";

type BrandLogoProps = {
  variant?: "header" | "footer";
  showTagline?: boolean;
  className?: string;
};

export function BrandLogo({
  variant = "header",
  showTagline = true,
  className,
}: BrandLogoProps) {
  const isFooter = variant === "footer";

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson/40 rounded-xl",
        className
      )}
      aria-label={`${siteConfig.name} - الصفحة الرئيسية`}
    >
      <div
        className={cn(
          "relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white transition-transform duration-200 group-hover:scale-[1.02]",
          isFooter
            ? "h-12 w-12 border-white/15 p-1.5 shadow-sm"
            : "h-11 w-11 border-surface-border p-1"
        )}
      >
        <Image
          src="/images/logo-mark.png"
          alt={`شعار ${siteConfig.name}`}
          width={64}
          height={74}
          className="h-full w-auto object-contain"
          priority={!isFooter}
        />
      </div>
      <div className="flex flex-col">
        <span
          className={cn(
            "text-base font-bold leading-tight tracking-tight sm:text-lg",
            isFooter ? "text-white" : "text-brand-crimson"
          )}
        >
          {siteConfig.name}
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-0.5 text-[11px] font-medium leading-none sm:text-xs",
              isFooter ? "text-white/75" : "text-brand-charcoal-soft"
            )}
          >
            {siteConfig.tagline}
          </span>
        )}
      </div>
    </Link>
  );
}
