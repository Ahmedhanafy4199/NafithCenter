import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  ParallaxFrame,
  HeartbeatLine,
} from "@/components/motion/primitives";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

const aboutHighlights = [
  "يُعد مركز نافذ من أقدم مراكز الحجامة في مدينة الدمام (مع حفظ دقة أي تاريخ أو رقم لحين تأكيده رسميًا).",
  "بيئة استقبال وعيادات منظمة تعكس الهدوء والاهتمام بالخصوصية.",
  "فصل واضح في المرافق والمواعيد بين قسم الرجال وقسم النساء.",
  "رؤية راسخة تجمع بين مواكبة العلم والمعرفة وإحياء السُّنّة.",
];

export function AboutPreview() {
  return (
    <section className="relative overflow-hidden section-padding bg-white">
      <div
        aria-hidden="true"
        className="ambient-orb-crimson pointer-events-none absolute right-0 top-10 h-80 w-80 rounded-full opacity-60"
      />
      <div className="container relative">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Editorial overlapping collage */}
          <Reveal className="lg:col-span-6">
  <div className="grid grid-cols-12 items-stretch gap-4">

    {/* Left Image */}
    <div className="col-span-7 min-h-[440px]">
      <div className="h-full overflow-hidden rounded-[1.75rem] border border-surface-border bg-white p-1.5 shadow-card-hover">
        <div className="relative h-full min-h-[428px] w-full overflow-hidden rounded-[1.35rem]">
          <Image
            src="/images/center-exterior-day.jpg"
            alt="المدخل الرئيسي لمركز نافذ للحجامة في الدمام"
            fill
            sizes="(max-width: 1024px) 60vw, 32vw"
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>
    </div>

    {/* Right Images */}
    <div className="col-span-5 flex min-h-[440px] flex-col gap-4">

      <div className="relative min-h-0 flex-1 overflow-hidden rounded-3xl border border-surface-border bg-white p-1.5 shadow-card">
        <div className="relative h-full min-h-0 w-full overflow-hidden rounded-2xl">
          <Image
            src="/images/center-consultation-room.jpg"
            alt="مكتب الاستشارة داخل مركز نافذ للحجامة"
            fill
            sizes="(max-width: 1024px) 40vw, 22vw"
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden rounded-3xl border border-brand-crimson-muted/70 shadow-card">
        <Image
          src="/images/center-reception.jpg"
          alt="استقبال مركز نافذ للحجامة"
          fill
          sizes="(max-width: 1024px) 40vw, 22vw"
          className="object-cover transition-transform duration-700 hover:scale-105"
        />
      </div>

    </div>
  </div>
</Reveal>

          {/* Copy column */}
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeader
                eyebrow="نبذة عن المركز"
                title="تجربة منظمة تجمع بين الوعي العلمي وإحياء السنة"
                subtitle="يعمل مركز نافذ للحجامة على استقبال المراجعين في مدينة الدمام والمنطقة الشرقية داخل بيئة مريحة وهادئة، مع وضوح كامل في المواعيد وقنوات التواصل."
              />
            </Reveal>

            <StaggerContainer className="mt-8 space-y-3" stagger={0.08}>
              {aboutHighlights.map((item) => (
                <StaggerItem key={item}>
                  <div className="flex items-start gap-3 rounded-2xl border border-surface-border bg-surface-subtle/60 px-4 py-3.5 transition-all duration-200 hover:border-brand-crimson-muted hover:bg-white hover:shadow-sm">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-crimson-soft text-brand-crimson">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="text-sm leading-7 text-brand-charcoal-soft sm:text-[15px]">
                      {item}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <Reveal
              delay={0.22}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/about"
                className={cn(
                  buttonVariants({ variant: "charcoal", size: "lg" }),
                  "btn-sheen rounded-2xl",
                )}
              >
                <span>تعرّف أكثر على المركز</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/instructions"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "rounded-2xl",
                )}
              >
                تعليمات قبل وبعد الحجامة
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
