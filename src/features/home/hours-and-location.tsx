import Link from "next/link";
import { Clock, MapPin, Mail, ExternalLink, AlertCircle, ArrowLeft } from "lucide-react";
import { workingHours } from "@/data/hours";
import { siteConfig } from "@/data/site";
import { SectionHeader } from "@/components/shared/section-header";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { SocialLinksRow } from "@/components/shared/social-icons";
import { PaymentBadges } from "@/components/shared/payment-badges";
import { LiveStatusBadge } from "@/components/shared/live-status-badge";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  SpotlightCard,
} from "@/components/motion/primitives";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export function HoursAndLocation() {
  return (
    <section className="section-padding border-t border-surface-border bg-surface-subtle">
      <div className="container">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="مواعيد العمل والموقع"
            title="مواعيد منفصلة وحالة دوام مباشرة للرجال والنساء"
            subtitle="نستقبل المراجعين من الدمام والخبر والظهران والمنطقة الشرقية. تحقق من حالة القسم الآن قبل التوجه للمركز."
          />
        </Reveal>

        {/* Working hours cards with live status */}
        <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-2" stagger={0.1}>
          {workingHours.map((dept) => (
            <StaggerItem key={dept.id}>
              <SpotlightCard className="h-full p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-brand-charcoal-dark">
                      {dept.title}
                    </h3>
                    <p className="mt-1 text-sm text-brand-charcoal-soft">
                      {dept.subtitle}
                    </p>
                  </div>
                  <LiveStatusBadge dept={dept.id} />
                </div>

                <div className="mt-6 divide-y divide-surface-border rounded-2xl border border-surface-border bg-surface-subtle/60 px-4">
                  {dept.rows.map((row) => (
                    <div
                      key={row.days}
                      className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
                    >
                      <span className="flex items-center gap-2 text-sm font-semibold text-brand-charcoal-dark">
                        <Clock className="h-4 w-4 text-brand-crimson" aria-hidden="true" />
                        {row.days}
                      </span>
                      {row.isPending ? (
                        <Badge variant="pending">{row.hours}</Badge>
                      ) : (
                        <span className="text-sm font-bold text-brand-crimson">
                          {row.hours}
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                {dept.note && (
                  <p className="mt-4 flex items-start gap-2 text-xs leading-6 text-amber-800">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{dept.note}</span>
                  </p>
                )}
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Contact & Map summary card */}
        <Reveal delay={0.12} className="mt-8">
          <div className="overflow-hidden rounded-[2rem] border border-surface-border bg-white shadow-card-hover">
            <div className="grid lg:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <div>
                  <span className="section-eyebrow">تواصل سريع</span>
                  <h3 className="mt-4 text-2xl font-bold text-brand-charcoal-dark">
                    قنوات التواصل الرسمية والموقع الجغرافي
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-brand-charcoal-soft">
                    يمكنك التواصل والحجز مباشرة عبر واتساب أو البريد الإلكتروني أو
                    حساباتنا الرسمية على منصات التواصل الاجتماعي.
                  </p>

                  <div className="mt-6 space-y-3.5 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" aria-hidden="true" />
                      <div>
                        {siteConfig.contact.googleMapsUrl ? (
                          <a
                            href={siteConfig.contact.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-semibold text-brand-charcoal-dark transition-colors hover:text-brand-crimson"
                          >
                            <span>
                              {siteConfig.contact.streetAddress || siteConfig.fullLocationLabel}
                            </span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-brand-crimson" aria-hidden="true" />
                          </a>
                        ) : (
                          <p className="font-semibold text-brand-charcoal-dark">
                            {siteConfig.contact.streetAddress || siteConfig.fullLocationLabel}
                          </p>
                        )}
                        {!siteConfig.contact.streetAddress && (
                          <p className="text-xs text-amber-700">
                            العنوان التفصيلي للحي والشارع قيد الإضافة بعد التأكيد
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 shrink-0 text-brand-crimson" aria-hidden="true" />
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="font-medium text-brand-charcoal hover:text-brand-crimson"
                        dir="ltr"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="mb-2.5 text-xs font-semibold text-brand-charcoal-muted">
                      حساباتنا على منصات التواصل
                    </p>
                    <SocialLinksRow variant="light" includeEmail={false} />
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-surface-border pt-6">
                  <WhatsAppButton size="md" />
                  <Link
                    href="/contact"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "md" }),
                      "rounded-xl"
                    )}
                  >
                    <span>صفحة التواصل والشكاوى</span>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Google Maps area */}
              <div className="relative flex min-h-[280px] flex-col justify-between border-t border-surface-border bg-surface-muted p-6 lg:col-span-6 lg:border-r lg:border-t-0">
                {siteConfig.contact.googleMapsEmbedUrl ? (
                  <div className="flex flex-1 flex-col gap-3">
                    <iframe
                      src={siteConfig.contact.googleMapsEmbedUrl}
                      title={`موقع ${siteConfig.name} على خرائط Google`}
                      className="h-full min-h-[280px] w-full flex-1 rounded-2xl border border-surface-border bg-white"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-surface-border-strong bg-white p-6 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-crimson-soft text-brand-crimson">
                      <MapPin className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <h4 className="mt-4 text-base font-bold text-brand-charcoal-dark">
                      خريطة الموقع على Google Maps
                    </h4>
                    <p className="mt-2 max-w-sm text-xs leading-6 text-brand-charcoal-soft sm:text-sm">
                      منطقة مخصصة لتضمين موقع مركز نافذ للحجامة في الدمام فور تزويدنا
                      برابط Google Maps الرسمي المعتمد.
                    </p>
                    {siteConfig.contact.googleMapsUrl ? (
                      <a
                        href={siteConfig.contact.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "primary", size: "sm" }),
                          "mt-5"
                        )}
                      >
                        <span>فتح الموقع على Google Maps</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <Badge variant="pending" className="mt-4">
                        بانتظار رابط الخريطة الرسمي
                      </Badge>
                    )}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-surface-border bg-white px-4 py-3">
                  <span className="text-xs font-semibold text-brand-charcoal">
                    وسائل الدفع المتاحة بالمركز:
                  </span>
                  <PaymentBadges variant="light" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
