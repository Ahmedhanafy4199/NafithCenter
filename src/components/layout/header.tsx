"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Mail, MapPin, Clock } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { mainNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "@/components/shared/brand-logo";
import { SocialLinksRow, WhatsAppIcon } from "@/components/shared/social-icons";
import { ScrollProgressBar } from "@/components/motion/primitives";
import { buttonVariants } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/utils/contact";
import { cn } from "@/utils/cn";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const whatsappUrl = buildWhatsAppUrl(
    "السلام عليكم، أرغب في الاستفسار أو حجز موعد في مركز نافذ للحجامة بالدمام."
  );

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/95 shadow-header border-b border-surface-border/70"
          : "bg-white border-b border-surface-border"
      )}
    >
      {/* Top utility bar (desktop) */}
      <div className="hidden border-b border-white/10 bg-brand-charcoal-dark text-white/85 md:block">
        <div className="container flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-brand-crimson-muted" aria-hidden="true" />
              {siteConfig.city}، {siteConfig.region}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-brand-crimson-muted" aria-hidden="true" />
              الرجال: 7 ص – 11 م | النساء: 2 م – 10 م (السبت – الخميس)
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              dir="ltr"
            >
              <span>{siteConfig.contact.email}</span>
              <Mail className="h-3.5 w-3.5 text-brand-crimson-muted" aria-hidden="true" />
            </a>
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <SocialLinksRow
              variant="dark"
              includeEmail={false}
              className="gap-1 [&_a]:h-6 [&_a]:w-6 [&_a]:rounded-md [&_a]:border-0 [&_a]:bg-transparent [&_svg]:h-3.5 [&_svg]:w-3.5"
            />
          </div>
        </div>
      </div>

      {/* Main header bar */}
      <div className="container flex h-[74px] items-center justify-between gap-4">
        <BrandLogo variant="header" />

        {/* Desktop navigation with sliding active pill */}
        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-0.5 rounded-2xl border border-surface-border/80 bg-surface-subtle/70 p-1 xl:flex">
          {mainNavigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-xl px-3 py-2 text-[13px] font-semibold transition-colors",
                  active
                    ? "text-brand-crimson"
                    : "text-brand-charcoal-soft hover:text-brand-charcoal-dark"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="header-nav-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl border border-brand-crimson-muted/70 bg-white shadow-sm"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "whatsapp", size: "sm" }),
                "btn-sheen hidden sm:inline-flex"
              )}
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>احجز عبر واتساب</span>
            </a>
          ) : (
            <Link
              href="/contact#whatsapp"
              className={cn(
                buttonVariants({ variant: "primary", size: "sm" }),
                "btn-sheen hidden sm:inline-flex"
              )}
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>التواصل والحجز</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-surface-border text-brand-charcoal transition-colors hover:border-brand-crimson/40 hover:bg-brand-crimson-soft hover:text-brand-crimson xl:hidden"
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <ScrollProgressBar />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-[74px] z-40 bg-brand-charcoal-dark/45 backdrop-blur-[2px] xl:hidden"
            />
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 top-[74px] z-50 max-h-[calc(100vh-74px)] overflow-y-auto border-b border-surface-border bg-white shadow-floating xl:hidden"
            >
              <nav aria-label="قائمة الجوال" className="container py-5">
                <ul className="space-y-1">
                  {mainNavigation.map((item, idx) => {
                    const active = isActive(item.href);
                    return (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.03 }}
                      >
                        <Link
                          href={item.href}
                          className={cn(
                            "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                            active
                              ? "bg-brand-crimson-soft text-brand-crimson"
                              : "text-brand-charcoal hover:bg-surface-subtle"
                          )}
                        >
                          <span>{item.label}</span>
                          {active && (
                            <span
                              className="h-2 w-2 rounded-full bg-brand-crimson"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>

                <div className="mt-5 space-y-3 border-t border-surface-border pt-5">
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "whatsapp", size: "lg" }),
                        "btn-sheen w-full"
                      )}
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      <span>احجز الآن عبر واتساب</span>
                    </a>
                  ) : (
                    <Link
                      href="/contact#whatsapp"
                      className={cn(
                        buttonVariants({ variant: "primary", size: "lg" }),
                        "btn-sheen w-full"
                      )}
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      <span>التواصل والحجز (واتساب قيد التفعيل)</span>
                    </Link>
                  )}

                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "md" }),
                      "w-full"
                    )}
                    dir="ltr"
                  >
                    <Mail className="h-4 w-4 text-brand-crimson" />
                    <span>{siteConfig.contact.email}</span>
                  </a>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs font-medium text-brand-charcoal-muted">
                      تابعنا على:
                    </span>
                    <SocialLinksRow variant="light" includeEmail={false} />
                  </div>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
