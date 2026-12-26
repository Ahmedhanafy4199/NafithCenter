"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ShieldCheck,
  Clock,
  MapPin,
  CreditCard,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { LiveStatusBadge } from "@/components/shared/live-status-badge";
import { HeartbeatLine, ParallaxFrame } from "@/components/motion/primitives";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const enter = (delay: number, y = 20) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.62, delay, ease: EASE_OUT },
        };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAFBFB] to-[#F4F6F7]">
      {/* Architectural ambient backdrop (pure radial gradients = 0 blur repaint cost) */}
      <div className="pointer-events-none absolute inset-0 bg-clinic-grid opacity-70" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="ambient-orb-crimson pointer-events-none absolute -top-44 left-[-10%] h-[620px] w-[620px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-charcoal pointer-events-none absolute bottom-[-15%] right-[-8%] h-[480px] w-[480px] rounded-full"
      />

      {/* Subtle watermarked logo dome silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 opacity-[0.025] lg:block"
      >
        <Image
          src="/images/logo-mark.png"
          alt=""
          width={560}
          height={640}
          className="h-[540px] w-auto select-none object-contain grayscale"
        />
      </div>

      <div className="container relative py-4 md:py-6 lg:py-9">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Editorial copy column */}
          <div className="lg:col-span-6">
            {/* Location + Live Riyadh time indicator */}
            <motion.div
              {...enter(0.05, 14)}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="section-eyebrow shadow-sm">
                <MapPin className="h-3.5 w-3.5 text-brand-crimson" aria-hidden="true" />
                {siteConfig.city} • {siteConfig.region}
              </span>
              <LiveStatusBadge dept="men" compact />
            </motion.div>

            {/* Headline */}
            <motion.h1
              {...enter(0.14, 24)}
              className="mt-6 text-4xl font-bold leading-[1.2] tracking-tight text-brand-charcoal-dark sm:text-5xl lg:text-[3.35rem]"
            >
              {siteConfig.name}
            </motion.h1>

            {/* Slogan + animated ECG line echoing the logo */}
            <motion.div {...enter(0.24, 18)} className="mt-3">
              <p className="inline-flex items-center gap-2 text-2xl font-semibold text-brand-crimson sm:text-3xl">
                <Sparkles className="h-5 w-5 text-brand-crimson/80" aria-hidden="true" />
                <span>{siteConfig.tagline}</span>
              </p>
              <div className="mt-3 max-w-xs">
                <HeartbeatLine className="h-7" strokeColor="#C41E28" opacity={0.65} />
              </div>
            </motion.div>

            <motion.p
              {...enter(0.32, 18)}
              className="mt-4 max-w-xl text-base leading-8 text-brand-charcoal-soft sm:text-lg"
            >
              وجهة صحية هادئة ومنظمة للحجامة في الدمام، تراعي الخصوصية التامة داخل
              قسمَين مستقلَّين للرجال والنساء، وتتيح لك الوصول السريع إلى المواعيد
              والموقع وقنوات التواصل الرسمية.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              {...enter(0.4, 16)}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <div className="relative inline-flex w-full sm:w-auto">
                <WhatsAppButton
                  size="lg"
                  label="احجز موعدك عبر واتساب"
                  pendingLabel="التواصل والحجز السريع"
                  className="btn-sheen h-[52px] w-full rounded-2xl px-7 text-base shadow-card-hover sm:w-auto"
                />
              </div>

              <Link
                href="/services"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-[52px] w-full rounded-2xl bg-white/95 px-6 text-base sm:w-auto"
                )}
              >
                <span>الأقسام والخدمات</span>
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              </Link>
            </motion.div>

            {/* Crisp verified metrics row */}
            <motion.div
              {...enter(0.5, 16)}
              className="mt-10 grid grid-cols-3 gap-3 rounded-3xl border border-surface-border bg-white/95 p-4 shadow-card sm:gap-5 sm:p-5"
            >
              <div className="flex flex-col gap-1 border-l border-surface-border pl-3 sm:pl-4">
                <ShieldCheck className="h-5 w-5 text-brand-crimson" aria-hidden="true" />
                <span className="mt-1 text-xs font-bold text-brand-charcoal-dark sm:text-sm">
                  قسمَان مستقلّان
                </span>
                <span className="text-[11px] text-brand-charcoal-muted">
                  للرجال وللنساء
                </span>
              </div>

              <div className="flex flex-col gap-1 border-l border-surface-border pl-3 sm:pl-4">
                <Clock className="h-5 w-5 text-brand-crimson" aria-hidden="true" />
                <span className="mt-1 text-xs font-bold text-brand-charcoal-dark sm:text-sm">
                  6 أيام عمل
                </span>
                <span className="text-[11px] text-brand-charcoal-muted">
                  + الجمعة للرجال
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <CreditCard className="h-5 w-5 text-brand-crimson" aria-hidden="true" />
                <span className="mt-1 text-xs font-bold text-brand-charcoal-dark sm:text-sm">
                  مدى وVisa
                </span>
                <span className="text-[11px] text-brand-charcoal-muted">
                  سداد إلكتروني مريح
                </span>
              </div>
            </motion.div>
          </div>

          {/* Layered visual editorial showcase */}
          <div className="relative lg:col-span-6">
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, scale: 0.94, y: 24 }}
              animate={prefersReduced ? undefined : { opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease: EASE_OUT }}
              className="relative mx-auto max-w-xl lg:max-w-none"
            >
              {/* Decorative crimson offset frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 hidden rounded-[2.25rem] border border-brand-crimson-muted/60 bg-gradient-to-br from-brand-crimson-soft/60 via-transparent to-surface-muted/60 sm:block"
              />

              {/* Primary reception showcase */}
              <ParallaxFrame offset={14}>
                <div className="overflow-hidden rounded-[2rem] border border-white bg-white p-2 shadow-floating">
                  <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[1.5rem]">
                    <Image
                      src="/images/center-reception.jpg"
                      alt="صالة الاستقبال الرئيسية في مركز نافذ للحجامة بالدمام"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-brand-charcoal-dark/65 via-transparent to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-5 text-white">
                      <div>
                        <p className="text-xs font-medium text-white/80">
                          الدمام • المملكة العربية السعودية
                        </p>
                        <p className="mt-0.5 text-sm font-bold sm:text-base">
                          صالة الاستقبال والانتظار الرئيسية
                        </p>
                      </div>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-sm">
                        <Image
                          src="/images/logo-mark.png"
                          alt=""
                          width={32}
                          height={36}
                          className="h-full w-auto object-contain"
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </ParallaxFrame>

              {/* Secondary twilight exterior card (floating) */}
              {/* <motion.div
                initial={prefersReduced ? undefined : { opacity: 0, x: 24, y: 20 }}
                animate={prefersReduced ? undefined : { opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.75, delay: 0.36, ease: EASE_OUT }}
                className="mt-4 grid grid-cols-2 gap-3 sm:mt-0 sm:block"
              >
                <div className="animate-nafith-float overflow-hidden rounded-2xl border-2 border-white bg-white p-1.5 shadow-floating sm:absolute sm:-bottom-10 sm:-right-8 sm:w-48">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl sm:aspect-[9/10]">
                    <Image
                      src="/images/center-exterior-evening.jpg"
                      alt="الواجهة الخارجية المضيئة لمركز نافذ للحجامة مساءً"
                      fill
                      sizes="(max-width: 640px) 50vw, 200px"
                      className="object-cover"
                    />
                  </div>
                </div>

                
                <div className="animate-nafith-float-delayed glass-panel rounded-2xl border border-white/90 p-4 shadow-floating sm:absolute sm:-top-7 sm:left-4 sm:min-w-[235px]">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold text-brand-crimson">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    مواعيد اليوم (بتوقيت الدمام)
                    
                  </p>
                  <div className="mt-2.5 space-y-2 text-[11px]">
                    <div className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-2.5 py-1.5 border border-surface-border/70">
                      <span className="font-bold text-brand-charcoal-dark">الرجال</span>
                      <span className="text-brand-charcoal-soft">7 ص – 11 م</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-2.5 py-1.5 border border-surface-border/70">
                      <span className="font-bold text-brand-charcoal-dark">النساء</span>
                      <span className="text-brand-charcoal-soft">2 م – 10 م</span>
                    </div>
                    <div className="pt-0.5">
                      <LiveStatusBadge dept="women" compact className="w-full justify-center" />
                    </div>
                  </div>
                </div>
              </motion.div> */}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
