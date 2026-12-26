"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { X, Expand, ChevronRight, ChevronLeft, Camera } from "lucide-react";
import type { GalleryImage } from "@/types";
import { SectionHeader } from "@/components/shared/section-header";
import { cn } from "@/utils/cn";

type FilterId = "all" | "reception" | "clinics" | "exterior";

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "الكل" },
  { id: "reception", label: "الاستقبال والانتظار" },
  { id: "clinics", label: "العيادات والاستشارة" },
  { id: "exterior", label: "الواجهة الخارجية" },
];

export function CenterGalleryClient({ images }: { images: GalleryImage[] }) {
  // Exclude images flagged with review notes from the homepage spotlight
  const safeImages = React.useMemo(
    () => images.filter((img) => !img.needsReviewNote),
    [images]
  );

  const [activeFilter, setActiveFilter] = React.useState<FilterId>("all");
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  const filtered =
    activeFilter === "all"
      ? safeImages
      : safeImages.filter((img) => img.category === activeFilter);

  React.useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowLeft")
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      if (e.key === "ArrowRight")
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, filtered.length]);

  const activePhoto = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <section className="section-padding bg-surface-subtle border-y border-surface-border">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="جولة مصورة"
            title="صور حقيقية من داخل مركز نافذ للحجامة"
            subtitle="تعرّف على أجواء الاستقبال، غرف الاستشارة والعيادات، وواجهة المركز في الدمام كما هي على أرض الواقع."
          />

          {/* Shared-element sliding category tabs */}
          <div
            role="tablist"
            aria-label="تصنيف صور المركز"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-surface-border bg-white p-1.5 shadow-sm"
          >
            {FILTERS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(tab.id);
                    setLightboxIdx(null);
                  }}
                  className={cn(
                    "relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                    active
                      ? "text-white"
                      : "text-brand-charcoal-soft hover:text-brand-charcoal-dark"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-brand-crimson shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Mosaic Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((img, idx) => {
              // Editorial bento span pattern on desktop when showing "all"
              const spanClass =
                activeFilter === "all"
                  ? idx === 0
                    ? "lg:col-span-7 lg:row-span-2"
                    : idx === 1
                    ? "lg:col-span-5"
                    : idx === 2
                    ? "lg:col-span-5"
                    : "lg:col-span-3"
                  : "lg:col-span-4";

              const heightClass =
                activeFilter === "all" && idx === 0
                  ? "aspect-[3/2] lg:aspect-auto lg:h-full lg:min-h-[420px]"
                  : "aspect-[4/3]";

              return (
                <motion.button
                  layout
                  key={img.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "group relative overflow-hidden rounded-3xl border border-surface-border bg-white text-right shadow-card transition-all duration-300 hover:border-brand-crimson-muted hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson",
                    spanClass
                  )}
                >
                  <div className={cn("relative w-full overflow-hidden", heightClass)}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-brand-charcoal-dark/80 via-brand-charcoal-dark/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                    />

                    {/* Expand icon */}
                    <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-charcoal-dark opacity-0 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>

                    {/* Caption overlay */}
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                          <Camera className="h-3 w-3" aria-hidden="true" />
                          صورة حقيقية
                        </span>
                        <p className="mt-2 text-sm font-bold text-white sm:text-base">
                          {img.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Animated Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-charcoal-dark/92 p-3 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-brand-charcoal-dark shadow-2xl sm:max-h-[calc(100dvh-3rem)]"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="إغلاق المعاينة"
                className="absolute left-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-brand-crimson"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[4/3] max-h-[calc(100dvh-8.5rem)] w-full min-h-0 shrink bg-black sm:aspect-[16/10] sm:max-h-[calc(100dvh-10rem)]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />
              </div>

              <div className="flex shrink-0 items-center justify-between gap-4 border-t border-white/10 px-5 py-4 text-white">
                <div>
                  <p className="text-sm font-bold sm:text-base">{activePhoto.caption}</p>
                  <p className="mt-0.5 text-xs text-white/65">
                    {lightboxIdx + 1} من {filtered.length}
                  </p>
                </div>

                {filtered.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx(
                          (lightboxIdx - 1 + filtered.length) % filtered.length
                        )
                      }
                      aria-label="الصورة السابقة"
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:bg-brand-crimson"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((lightboxIdx + 1) % filtered.length)
                      }
                      aria-label="الصورة التالية"
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:bg-brand-crimson"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
