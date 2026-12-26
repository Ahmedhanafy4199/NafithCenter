"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { FaqCategory, FaqItem } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/utils/cn";

type FaqAccordionClientProps = {
  categories: FaqCategory[];
  items: FaqItem[];
};

export function FaqAccordionClient({ categories, items }: FaqAccordionClientProps) {
  const [activeCat, setActiveCat] = React.useState<string>("all");
  const [openId, setOpenId] = React.useState<string | null>(items[0]?.id ?? null);

  const visibleItems =
    activeCat === "all" ? items : items.filter((item) => item.categoryId === activeCat);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div>
      {/* Sliding pill category chips */}
      <div className="mb-8 inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-surface-border bg-surface-subtle p-1.5">
        {[{ id: "all", label: `جميع الأسئلة (${items.length})` }, ...categories].map((cat) => {
          const active = activeCat === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              className={cn(
                "relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                active
                  ? "text-white"
                  : "text-brand-charcoal-soft hover:text-brand-charcoal-dark"
              )}
            >
              {active && (
                <motion.span
                  layoutId="faq-category-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-brand-crimson shadow-sm"
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Accordion list */}
      <div className="space-y-3">
        {visibleItems.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={cn(
                "overflow-hidden rounded-2xl border bg-white transition-all duration-200",
                isOpen
                  ? "border-brand-crimson-muted shadow-card"
                  : "border-surface-border hover:border-surface-border-strong"
              )}
            >
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right sm:px-6 sm:py-5"
              >
                <div className="flex flex-col items-start gap-1.5">
                  {item.isPlaceholder && (
                    <Badge variant="pending">بانتظار الاعتماد الطبي</Badge>
                  )}
                  <span className="text-sm font-bold leading-relaxed text-brand-charcoal-dark sm:text-base">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-brand-crimson transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-panel-${item.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-surface-border bg-surface-subtle/50 px-5 py-4 text-sm leading-8 text-brand-charcoal-soft sm:px-6 sm:text-base">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
