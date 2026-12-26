import {
  ExternalLink,
  MessageSquareQuote,
  Star,
  ThumbsUp,
  BadgeCheck,
  RefreshCw,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { getGoogleReviewsSummary } from "@/utils/google-reviews";
import { PageHero } from "@/components/shared/page-hero";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/motion/fade-in";
import { buildPageMetadata } from "@/utils/seo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export const revalidate = 21600;

export const metadata = buildPageMetadata({
  title: "التقييمات والمراجعات",
  description:
    "تقييمات وتجارب مراجعي مركز نافذ للحجامة بالدمام الحقيقية والموثقة من خرائط Google، مرتّبة حسب الأعلى تقييمًا.",
  path: "/reviews",
  keywords: [
    "تقييمات مركز نافذ للحجامة",
    "مراجعات مركز حجامة الدمام",
    "آراء العملاء نافذ للحجامة",
  ],
});

function StarRow({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, starIdx) => (
        <Star
          key={starIdx}
          className={cn(
            "h-4 w-4",
            starIdx < rounded
              ? "fill-amber-400 text-amber-400"
              : "fill-surface-muted text-surface-border-strong"
          )}
        />
      ))}
    </div>
  );
}

export default async function ReviewsPage() {
  const googleReviewsUrl = siteConfig.contact.googleReviewsUrl;
  const summary = await getGoogleReviewsSummary();

  return (
    <>
      <PageHero
        eyebrow="ثقة المراجعين"
        title="التقييمات والمراجعات الحقيقية"
        description="تقييمات موثقة منقولة نصًا من صفحة مركز نافذ للحجامة على خرائط Google، ومرتّبة تلقائيًا لعرض الأعلى تقييمًا أولًا."
        breadcrumbs={[
          { label: "الرئيسية", href: "/" },
          { label: "التقييمات والمراجعات" },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container">
          {/* Rating summary + distribution card */}
          <div className="card-surface overflow-hidden p-7 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              {/* Overall score */}
              <div className="lg:col-span-4">
                <span className="section-eyebrow">Google Business Profile</span>
                <div className="mt-4 flex items-center gap-4">
                  <span className="text-5xl font-extrabold leading-none tracking-tight text-brand-charcoal-dark">
                    {summary.rating.toFixed(1)}
                  </span>
                  <div>
                    <StarRow rating={summary.rating} />
                    <p className="mt-1.5 text-sm font-semibold text-brand-charcoal-soft">
                      بناءً على {summary.totalReviews} تقييمًا على Google
                    </p>
                  </div>
                </div>

                <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-surface-subtle px-3 py-1.5 text-xs font-medium text-brand-charcoal-soft">
                  <RefreshCw className="h-3.5 w-3.5 text-brand-crimson" aria-hidden="true" />
                  {summary.isLiveApi ? (
                    <span>تحديث تلقائي مباشر عبر Google Places API</span>
                  ) : (
                    <span>تقييمات موثقة من Google Maps · آخر مزامنة {summary.lastSyncedAt}</span>
                  )}
                </div>
              </div>

              {/* Distribution bars */}
              {summary.breakdown && summary.breakdown.length > 0 && (
                <div className="space-y-2.5 lg:col-span-5">
                  {summary.breakdown.map((row) => {
                    const pct =
                      summary.totalReviews > 0
                        ? Math.round((row.count / summary.totalReviews) * 100)
                        : 0;
                    return (
                      <div key={row.stars} className="flex items-center gap-3 text-xs">
                        <span className="flex w-10 shrink-0 items-center justify-end gap-1 font-bold text-brand-charcoal-dark">
                          {row.stars}
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                        </span>
                        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-surface-muted">
                          <div
                            className="h-full rounded-full bg-amber-400 transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-10 shrink-0 text-left font-semibold text-brand-charcoal-muted">
                          {row.count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* CTA */}
              <div className="flex flex-col items-start gap-3 lg:col-span-3 lg:items-end">
                {googleReviewsUrl && (
                  <a
                    href={googleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "primary", size: "lg" }),
                      "btn-sheen w-full lg:w-auto"
                    )}
                  >
                    <span>عرض جميع مراجعات Google</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                <p className="text-xs leading-6 text-brand-charcoal-muted lg:text-left">
                  مرتّبة تلقائيًا حسب الأعلى تقييمًا (5 نجوم)
                </p>
              </div>
            </div>
          </div>

          {/* Reviews grid */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {summary.reviews.map((review, idx) => (
              <FadeIn key={review.id} delay={Math.min(idx * 0.04, 0.3)}>
                <article className="card-surface flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <StarRow rating={review.rating ?? 5} />
                      <Badge variant="neutral" className="text-[11px]">
                        {review.dateLabel}
                      </Badge>
                    </div>

                    <MessageSquareQuote
                      className="mt-5 h-6 w-6 text-brand-crimson/35"
                      aria-hidden="true"
                    />
                    <p className="mt-2.5 whitespace-pre-line text-sm leading-7 text-brand-charcoal-soft">
                      {review.comment}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-surface-border pt-4">
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 truncate text-xs font-bold text-brand-charcoal-dark">
                        <span className="truncate">{review.reviewerName}</span>
                        {review.isLocalGuide && (
                          <BadgeCheck
                            className="h-3.5 w-3.5 shrink-0 text-emerald-600"
                            aria-label="مرشد محلي على Google"
                          />
                        )}
                      </p>
                      {review.authorMeta && (
                        <p className="mt-0.5 truncate text-[11px] text-brand-charcoal-muted">
                          {review.authorMeta}
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {review.likesCount && review.likesCount > 0 ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-surface-subtle px-2 py-0.5 text-[10px] font-semibold text-brand-charcoal-soft">
                          <ThumbsUp className="h-3 w-3 text-brand-crimson/70" aria-hidden="true" />
                          {review.likesCount}
                        </span>
                      ) : null}
                      <span className="rounded-full bg-surface-subtle px-2.5 py-0.5 text-[10px] font-bold text-brand-charcoal-muted">
                        Google Maps
                      </span>
                    </div>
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
