import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ShieldCheck,
  Users,
  Sparkles,
  HeartPulse,
  Clock,
} from "lucide-react";
import { services } from "@/data/services";
import { SectionHeader } from "@/components/shared/section-header";
import { LiveStatusBadge } from "@/components/shared/live-status-badge";
import { Badge } from "@/components/ui/badge";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  SpotlightCard,
} from "@/components/motion/primitives";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export function ServicesPreview() {
  const menSection = services.find((s) => s.slug === "men-section");
  const womenSection = services.find((s) => s.slug === "women-section");
  const pendingSlots = services.filter((s) => s.isPlaceholder);

  return (
    <section className="section-padding border-y border-surface-border bg-white">
      <div className="container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="الأقسام والخدمات"
              title="أقسام مستقلة مهيأة وبنية خدمات مرنة"
              subtitle="نعرض الأقسام المؤكدة بمواعيدها الرسمية مع حالة الدوام المباشرة، بينما تبقى خانات الخدمات التفصيلية محددة بوضوح بانتظار اعتماد القائمة النهائية من الإدارة."
            />
            <Link
              href="/services"
              className={cn(
                buttonVariants({ variant: "outline", size: "md" }),
                "shrink-0 rounded-xl"
              )}
            >
              <span>عرض جميع الخدمات</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Flagship Bento Row: Men & Women Confirmed Sections */}
        <StaggerContainer className="mt-10 grid gap-6 lg:grid-cols-2" stagger={0.1}>
          {menSection && (
            <StaggerItem>
              <Link
                href={`/services/${menSection.slug}`}
                className="group relative isolate block h-full overflow-hidden rounded-[2rem] border border-white/10 bg-brand-charcoal-dark text-white shadow-card transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-brand-crimson/50 hover:shadow-card-hover"
              >
                <div className="relative h-56 w-full overflow-hidden bg-brand-charcoal-dark sm:h-64">
                  <Image
                    src="/images/center-clinic-room.jpg"
                    alt="غرفة جلسات قسم الرجال في مركز نافذ للحجامة"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out [backface-visibility:hidden] group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -bottom-px h-16 bg-gradient-to-t from-brand-charcoal-dark via-brand-charcoal-dark/35 to-transparent"
                  />
                  <div className="absolute right-5 top-5 flex flex-wrap items-center gap-2">
                    <Badge variant="confirmed">قسم معتمد</Badge>
                    <LiveStatusBadge dept="men" compact />
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-crimson text-white shadow-sm">
                        <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-2xl font-bold">{menSection.title}</h3>
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 transition-all duration-300 group-hover:-translate-x-1 group-hover:bg-brand-crimson">
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
                    {menSection.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4 text-xs text-white/75">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-brand-crimson-muted" aria-hidden="true" />
                      السبت – الخميس: 7 ص – 11 م
                    </span>
                    <span className="text-white/30">•</span>
                    <span>الجمعة: 4 م – 10 م</span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          )}

          {womenSection && (
            <StaggerItem>
              <Link
                href={`/services/${womenSection.slug}`}
                className="group relative isolate block h-full overflow-hidden rounded-[2rem] border border-brand-crimson/35 bg-brand-charcoal-dark text-white shadow-card transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-brand-crimson/60 hover:shadow-card-hover"
              >
                <div className="relative h-56 w-full overflow-hidden bg-brand-charcoal-dark sm:h-64">
                  <Image
                    src="/images/center-consultation-room.jpg"
                    alt="بيئة الاستشارة والخصوصية في قسم النساء بمركز نافذ للحجامة"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out [backface-visibility:hidden] group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -bottom-px h-16 bg-gradient-to-t from-brand-charcoal-dark via-brand-charcoal-dark/35 to-transparent"
                  />
                  <div className="absolute right-5 top-5 flex flex-wrap items-center gap-2">
                    <Badge variant="confirmed">قسم معتمد</Badge>
                    <LiveStatusBadge dept="women" compact />
                  </div>
                </div>

                <div className="bg-gradient-to-b from-brand-charcoal-dark via-[#231E20] to-[#2B1D20] p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-crimson text-white shadow-sm">
                        <Users className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-2xl font-bold">{womenSection.title}</h3>
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 transition-all duration-300 group-hover:-translate-x-1 group-hover:bg-brand-crimson">
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
                    {womenSection.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4 text-xs text-white/75">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-brand-crimson-muted" aria-hidden="true" />
                      السبت – الخميس: 2 م – 10 م
                    </span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          )}
        </StaggerContainer>

      </div>
    </section>
  );
}
