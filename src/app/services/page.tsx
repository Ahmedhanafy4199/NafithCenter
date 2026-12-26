import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  Users,
  Sparkles,
  HeartPulse,
  Activity,
  Stethoscope,
} from "lucide-react";
import { services } from "@/data/services";
import type { ServiceItem } from "@/types";
import { PageHero } from "@/components/shared/page-hero";
import { PlaceholderNotice } from "@/components/shared/placeholder-notice";
import { Badge } from "@/components/ui/badge";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { FadeIn } from "@/components/motion/fade-in";
import { buildPageMetadata } from "@/utils/seo";

export const metadata = buildPageMetadata({
  title: "الخدمات والأقسام",
  description:
    "تعرّف على أقسام الرجال والنساء في مركز نافذ للحجامة بالدمام والهيكل المخصص لإضافة تفاصيل الخدمات المعتمدة فور تأكيدها من إدارة المركز.",
  path: "/services",
  keywords: [
    "خدمات الحجامة في الدمام",
    "الحجامة النسائية بالدمام",
    "قسم الرجال للحجامة",
  ],
});

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  const cls = "h-6 w-6";
  switch (name) {
    case "shieldCheck":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "users":
      return <Users className={cls} aria-hidden="true" />;
    case "heartPulse":
      return <HeartPulse className={cls} aria-hidden="true" />;
    case "activity":
      return <Activity className={cls} aria-hidden="true" />;
    case "stethoscope":
      return <Stethoscope className={cls} aria-hidden="true" />;
    default:
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="الأقسام والخدمات"
        title="أقسام مركز نافذ للحجامة والخدمات المعتمدة"
        description="تم تصميم هذه الصفحة وصفحات التفاصيل المستقلة لتكون مرنة وسهلة التحديث من ملف مركزي واحد، دون افتراض أي خدمة أو سعر قبل اعتماده رسميًا من المركز."
        breadcrumbs={[
          { label: "الرئيسية", href: "/" },
          { label: "الخدمات" },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container">
          {/* <PlaceholderNotice
            title="تنبيه مهم حول قائمة الخدمات"
            description="نُبرز حاليًا الأقسام المؤكدة (قسم الرجال وقسم النساء بمواعيدهما الرسمية). أما الخانات المعنونة بـ (بانتظار اعتماد المركز) فهي قوالب تنظيمية جاهزة لاستقبال قائمة الخدمات المعتمدة (مثل مواضع الحجامة أو أنواع الجلسات) فور إرسالها من إدارة المركز."
          /> */}

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.map((service, idx) => (
              <FadeIn key={service.slug} delay={idx * 0.06}>
                <article className="card-surface-hover flex h-full flex-col p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        service.isPlaceholder
                          ? "bg-amber-50 text-amber-700"
                          : "bg-brand-crimson-soft text-brand-crimson"
                      }`}
                    >
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <Badge variant={service.isPlaceholder ? "pending" : "confirmed"}>
                      {service.statusLabel}
                    </Badge>
                  </div>

                  <p className="mt-4 text-xs font-semibold text-brand-charcoal-muted">
                    {service.category}
                  </p>
                  <h2 className="mt-1.5 text-xl font-bold text-brand-charcoal-dark">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-brand-charcoal-soft sm:text-base">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2 border-t border-surface-border pt-4 text-xs text-brand-charcoal-soft sm:text-sm">
                    {service.highlights.slice(0, 3).map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-crimson" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-crimson hover:text-brand-crimson-dark"
                    >
                      <span>تفاصيل أكثر</span>
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <WhatsAppButton size="sm" pendingLabel="استفسار وحجز" />
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
