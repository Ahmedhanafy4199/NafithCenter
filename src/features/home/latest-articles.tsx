import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { getAllArticles } from "@/utils/articles";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/primitives";
import { buttonVariants } from "@/components/ui/button";
import { formatArabicDate } from "@/utils/contact";
import { cn } from "@/utils/cn";

export function LatestArticles() {
  const articles = getAllArticles().slice(0, 3);
  const [lead, ...rest] = articles;

  return (
    <section className="section-padding bg-white">
      <div className="container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="المدونة التوعوية"
              title="أحدث المقالات والقوالب التحريرية"
              subtitle="مدونة متخصصة مبنية على ملفات محلية سهلة الإضافة أسبوعيًا، ولا يُنشر أي محتوى طبي فيها إلا بعد مراجعة بشرية مختصة."
            />
            <Link
              href="/blog"
              className={cn(
                buttonVariants({ variant: "outline", size: "md" }),
                "shrink-0 rounded-xl"
              )}
            >
              <span>تصفّح جميع المقالات</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {lead && (
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Lead editorial card */}
            <Reveal className="lg:col-span-7">
              <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-surface-border bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-crimson-muted hover:shadow-card-hover">
                <Link
                  href={`/blog/${lead.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-surface-muted"
                >
                  {lead.coverImage && (
                    <Image
                      src={lead.coverImage}
                      alt={lead.coverAlt || lead.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-brand-charcoal-dark/55 via-transparent to-transparent"
                  />
                  <div className="absolute right-5 top-5 flex flex-wrap gap-2">
                    <Badge variant="crimson">{lead.category}</Badge>
                    {lead.reviewStatus === "template-pending-review" && (
                      <Badge variant="pending">قالب للمراجعة</Badge>
                    )}
                  </div>
                </Link>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="text-xl font-bold leading-snug text-brand-charcoal-dark transition-colors group-hover:text-brand-crimson sm:text-2xl">
                    <Link href={`/blog/${lead.slug}`}>{lead.title}</Link>
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-brand-charcoal-soft sm:text-base">
                    {lead.excerpt}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-surface-border pt-4 text-xs text-brand-charcoal-muted">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-brand-crimson" aria-hidden="true" />
                        {formatArabicDate(lead.publishedAt)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-brand-crimson" aria-hidden="true" />
                        {lead.readingTimeMinutes} دقائق قراءة
                      </span>
                    </div>
                    <Link
                      href={`/blog/${lead.slug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-brand-crimson"
                    >
                      <span>اقرأ المقال</span>
                      <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Stacked secondary cards */}
            <StaggerContainer className="flex flex-col gap-6 lg:col-span-5" stagger={0.1}>
              {rest.map((article) => (
                <StaggerItem key={article.slug} className="flex-1">
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-surface-border bg-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-crimson-muted hover:shadow-card-hover sm:flex-row lg:flex-col xl:flex-row">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden bg-surface-muted sm:aspect-auto sm:w-44 lg:aspect-[16/9] lg:w-full xl:aspect-auto xl:w-44"
                    >
                      {article.coverImage && (
                        <Image
                          src={article.coverImage}
                          alt={article.coverAlt || article.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 200px"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Badge variant="crimson">{article.category}</Badge>
                          {article.reviewStatus === "template-pending-review" && (
                            <Badge variant="pending">للمراجعة</Badge>
                          )}
                        </div>
                        <h3 className="mt-2.5 text-base font-bold leading-snug text-brand-charcoal-dark transition-colors group-hover:text-brand-crimson">
                          <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                        </h3>
                        <p className="mt-2 line-clamp-2 text-xs leading-6 text-brand-charcoal-soft">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between text-[11px] text-brand-charcoal-muted">
                        <span>{formatArabicDate(article.publishedAt)}</span>
                        <Link
                          href={`/blog/${article.slug}`}
                          className="inline-flex items-center gap-1 font-semibold text-brand-crimson"
                        >
                          <span>اقرأ</span>
                          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        )}
      </div>
    </section>
  );
}
