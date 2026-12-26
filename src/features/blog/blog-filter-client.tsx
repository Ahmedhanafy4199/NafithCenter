"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ArticleCategory, ArticleSummary } from "@/types";
import { ArticleCard } from "@/features/blog/article-card";
import { cn } from "@/utils/cn";

type BlogFilterClientProps = {
  articles: ArticleSummary[];
  categories: ArticleCategory[];
};

export function BlogFilterClient({ articles, categories }: BlogFilterClientProps) {
  const [selected, setSelected] = React.useState<ArticleCategory | "all">("all");

  const filtered =
    selected === "all"
      ? articles
      : articles.filter((item) => item.category === selected);

  return (
    <div>
      {/* Sliding pill category filter bar */}
      <div
        role="tablist"
        aria-label="تصنيفات المقالات"
        className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-surface-border bg-surface-subtle p-1.5"
      >
        {(["all", ...categories] as (ArticleCategory | "all")[]).map((cat) => {
          const active = selected === cat;
          const count =
            cat === "all"
              ? articles.length
              : articles.filter((a) => a.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(cat)}
              className={cn(
                "relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                active
                  ? "text-white"
                  : "text-brand-charcoal-soft hover:text-brand-charcoal-dark"
              )}
            >
              {active && (
                <motion.span
                  layoutId="blog-category-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-brand-crimson shadow-sm"
                />
              )}
              <span className="relative z-10">
                {cat === "all" ? "الكل" : cat} ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Articles grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-surface-border-strong bg-surface-subtle p-10 text-center">
          <p className="text-sm font-medium text-brand-charcoal-soft">
            لا توجد مقالات منشورة ضمن هذا التصنيف حاليًا.
          </p>
        </div>
      ) : (
        <motion.div
          layout
          className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((article) => (
              <motion.div
                layout
                key={article.slug}
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <ArticleCard article={article} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
