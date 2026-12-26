import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import type { ArticleSummary } from "@/types";
import { Badge } from "@/components/ui/badge";
import { formatArabicDate } from "@/utils/contact";

export function ArticleCard({ article }: { article: ArticleSummary }) {
  return (
    <article className="card-surface-hover group flex h-full flex-col overflow-hidden">
      <Link href={`/blog/${article.slug}`} className="relative block aspect-[3/2] w-full overflow-hidden bg-surface-muted">
        {article.coverImage ? (
          <Image
            src={article.coverImage}
            alt={article.coverAlt || article.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-brand-crimson-soft text-brand-crimson">
            <span className="text-sm font-semibold">مركز نافذ للحجامة</span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="crimson">{article.category}</Badge>
          {article.reviewStatus === "template-pending-review" && (
            <Badge variant="pending">قالب للمراجعة</Badge>
          )}
        </div>

        <h3 className="mt-3.5 text-lg font-bold leading-snug text-brand-charcoal-dark transition-colors group-hover:text-brand-crimson">
          <Link href={`/blog/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-7 text-brand-charcoal-soft">
          {article.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-surface-border pt-4 text-xs text-brand-charcoal-muted">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {formatArabicDate(article.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {article.readingTimeMinutes} د
            </span>
          </div>

          <Link
            href={`/blog/${article.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-brand-crimson hover:text-brand-crimson-dark"
            aria-label={`قراءة مقال: ${article.title}`}
          >
            <span>اقرأ</span>
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
