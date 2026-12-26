import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/shared/social-icons";
import { buildWhatsAppUrl } from "@/utils/contact";
import { cn } from "@/utils/cn";

type WhatsAppButtonProps = {
  label?: string;
  pendingLabel?: string;
  message?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

/**
 * Renders a direct WhatsApp booking CTA ONLY when a confirmed WhatsApp number
 * is set in `src/data/site.ts`. Otherwise routes cleanly to `/contact#whatsapp`
 * so no broken or fabricated phone links are ever shipped.
 */
export function WhatsAppButton({
  label = "احجز عبر واتساب",
  pendingLabel = "التواصل والحجز (واتساب قيد التفعيل)",
  message = "السلام عليكم، أرغب في الاستفسار أو حجز موعد في مركز نافذ للحجامة بالدمام.",
  size = "lg",
  className,
}: WhatsAppButtonProps) {
  const url = buildWhatsAppUrl(message);

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          buttonVariants({ variant: "whatsapp", size }),
          "btn-sheen",
          className
        )}
      >
        <WhatsAppIcon className={size === "sm" ? "h-4 w-4" : "h-5 w-5"} />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <Link
      href="/contact#whatsapp"
      className={cn(
        buttonVariants({ variant: "primary", size }),
        "btn-sheen",
        className
      )}
    >
      <WhatsAppIcon className={size === "sm" ? "h-4 w-4" : "h-5 w-5"} />
      <span>{pendingLabel}</span>
    </Link>
  );
}
