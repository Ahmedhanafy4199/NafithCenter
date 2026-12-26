import { ClipboardList, CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { instructionGroups } from "@/data/instructions";
import { PageHero } from "@/components/shared/page-hero";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/motion/fade-in";
import { buildPageMetadata } from "@/utils/seo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export const metadata = buildPageMetadata({
  title: "التعليمات قبل الحجامة وبعدها",
  description:
    "تعرّف على التعليمات المعتمدة من مركز نافذ للحجامة بالدمام لما قبل جلسة الحجامة وما بعدها لضمان تجربة مريحة وآمنة.",
  path: "/instructions",
  keywords: ["تعليمات قبل الحجامة", "تعليمات بعد الحجامة", "إرشادات جلسة الحجامة"],
});

export default function InstructionsPage() {
  return (
    <>
      <PageHero
        eyebrow="إرشادات المراجعين"
        title="تعليمات ما قبل الجلسة وما بعدها"
        description="التوجيهات المعتمدة من مركز نافذ للحجامة للاستعداد قبل الموعد والعناية بعد انتهاء الجلسة."
        breadcrumbs={[
          { label: "الرئيسية", href: "/" },
          { label: "التعليمات" },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container">
         
          <div className=" grid gap-8 lg:grid-cols-2">
            {instructionGroups.map((group, groupIdx) => (
              <FadeIn key={group.id} delay={groupIdx * 0.08}>
                <section className="card-surface flex h-full flex-col overflow-hidden">
                  <div
                    className={cn(
                      "flex items-center justify-between gap-3 border-b border-surface-border px-6 py-5 sm:px-7",
                      group.id === "before"
                        ? "bg-brand-crimson-soft/60"
                        : "bg-surface-subtle"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "flex h-11 w-11 items-center justify-center rounded-2xl",
                          group.id === "before"
                            ? "bg-brand-crimson text-white"
                            : "bg-brand-charcoal text-white"
                        )}
                      >
                        <ClipboardList className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-brand-charcoal-dark sm:text-xl">
                          {group.title}
                        </h2>
                        <p className="text-xs text-brand-charcoal-soft">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 space-y-4 p-6 sm:p-7">
                    {group.items.map((item, idx) => (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-surface-border bg-surface-subtle/50 p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-brand-charcoal-dark">
                            <CheckCircle2
                              className="h-4 w-4 text-brand-crimson"
                              aria-hidden="true"
                            />
                            <span>
                              {idx + 1}. {item.title}
                            </span>
                          </span>
                          {item.isPlaceholder && (
                            <Badge variant="pending">بانتظار النص الرسمي</Badge>
                          )}
                        </div>
                        <p className="mt-2.5 text-sm leading-7 text-brand-charcoal-soft">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </FadeIn>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-surface-border bg-surface-subtle p-7 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-brand-charcoal-dark">
                هل لديك استفسار قبل موعد زيارتك؟
              </h3>
              <p className="mt-1 text-sm text-brand-charcoal-soft">
                راجع الأسئلة الشائعة أو تواصل مباشرة عبر القنوات الرسمية للمركز.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <WhatsAppButton size="md" />
              <Link
                href="/faq"
                className={cn(buttonVariants({ variant: "outline", size: "md" }))}
              >
                <span>الأسئلة الشائعة</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
