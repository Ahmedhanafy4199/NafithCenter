import Link from "next/link";
import { Mail, MapPin, Clock, CreditCard } from "lucide-react";
import { siteConfig } from "@/data/site";
import { workingHours } from "@/data/hours";
import { footerInfoLinks, footerQuickLinks } from "@/data/navigation";
import { BrandLogo } from "@/components/shared/brand-logo";
import { SocialLinksRow, WhatsAppIcon } from "@/components/shared/social-icons";
import { PaymentBadges } from "@/components/shared/payment-badges";
import { buildWhatsAppUrl } from "@/utils/contact";

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    "السلام عليكم، أرغب في الاستفسار أو حجز موعد في مركز نافذ للحجامة."
  );

  return (
    <footer className="border-t border-brand-charcoal/10 bg-brand-charcoal-dark text-white">
      {/* Payment convenience strip */}
      <div className="border-b border-white/10 bg-brand-charcoal/60">
        <div className="container flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-crimson/20 text-brand-crimson-muted">
              <CreditCard className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white sm:text-base">
                وسائل دفع إلكترونية مريحة ومؤكدة
              </h2>
              <p className="mt-0.5 text-xs text-white/70 sm:text-sm">
                نوفر لك سهولة السداد داخل المركز عبر بطاقات مدى وVisa المعتمدة.
              </p>
            </div>
          </div>
          <PaymentBadges variant="dark" />
        </div>
      </div>

      {/* Main footer grid */}
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand column */}
        <div className="lg:col-span-1">
          <BrandLogo variant="footer" />
          <p className="mt-4 text-sm leading-7 text-white/75">
            {siteConfig.description}
          </p>
          <div className="mt-5">
            <p className="mb-2.5 text-xs font-semibold text-white/60">
              حسابات التواصل الرسمية
            </p>
            <SocialLinksRow variant="dark" includeEmail />
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-sm font-bold text-white">روابط سريعة</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {footerQuickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <span className="h-1 w-1 rounded-full bg-brand-crimson" aria-hidden="true" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <h3 className="mt-6 text-sm font-bold text-white">معلومات تهمك</h3>
          <ul className="mt-3 space-y-2.5 text-sm text-white/75">
            {footerInfoLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <span className="h-1 w-1 rounded-full bg-brand-crimson" aria-hidden="true" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours column */}
        <div>
          <h3 className="flex items-center gap-2 text-sm font-bold text-white">
            <Clock className="h-4 w-4 text-brand-crimson-muted" aria-hidden="true" />
            مواعيد العمل
          </h3>
          <div className="mt-4 space-y-4">
            {workingHours.map((dept) => (
              <div
                key={dept.id}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
              >
                <p className="text-xs font-bold text-white">{dept.title}</p>
                <ul className="mt-2 space-y-1.5 text-xs text-white/75">
                  {dept.rows.map((row) => (
                    <li key={row.days} className="flex flex-col gap-0.5">
                      <span className="font-medium text-white/90">{row.days}</span>
                      <span className={row.isPending ? "text-amber-300/90" : "text-white/70"}>
                        {row.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Contact column */}
        <div>
          <h3 className="text-sm font-bold text-white">التواصل والموقع</h3>
          <ul className="mt-4 space-y-3.5 text-sm text-white/75">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson-muted" aria-hidden="true" />
              <span>
                {siteConfig.contact.googleMapsUrl ? (
                  <a
                    href={siteConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {siteConfig.contact.streetAddress || siteConfig.fullLocationLabel}
                  </a>
                ) : siteConfig.contact.streetAddress ? (
                  siteConfig.contact.streetAddress
                ) : (
                  siteConfig.fullLocationLabel
                )}
                {!siteConfig.contact.streetAddress && (
                  <span className="mt-1 block text-xs text-amber-300/90">
                    (العنوان التفصيلي ورابط الخريطة قيد الإضافة)
                  </span>
                )}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson-muted" aria-hidden="true" />
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="transition-colors hover:text-white"
                dir="ltr"
              >
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-xs leading-6 text-white/75">
              <span className="block font-semibold text-white">واتساب والحجز السريع</span>
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 rounded-lg bg-[#1F8A4C] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#19733F]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span dir="ltr">{siteConfig.contact.phoneNumber || "WhatsApp"}</span>
                </a>
              ) : (
                <span className="mt-1 block text-amber-300/90">
                  سيُفعّل رقم واتساب ورقم الاتصال الرسمي فور تزويدنا بهما.
                </span>
              )}
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/60 sm:flex-row">
          <p>
            © {year} {siteConfig.name} — {siteConfig.city}، {siteConfig.country}. جميع الحقوق محفوظة.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
