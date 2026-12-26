"use client";

import * as React from "react";
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/utils/cn";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Lightweight brand-crimson scroll progress indicator pinned along the header bottom.
 * Uses GPU-only scaleX transform via MotionValue (zero React re-renders on scroll).
 */
export function ScrollProgressBar({ className }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.002,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "100% 50%" }}
      className={cn(
        "h-[2px] w-full bg-gradient-to-l from-brand-crimson via-brand-crimson-dark to-brand-crimson/70 will-change-transform",
        className
      )}
    />
  );
}

/**
 * Crisp vertical entrance reveal for sections & cards.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  scale = 0.99,
  duration = 0.45,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  scale?: number;
  duration?: number;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Orchestrates smooth staggered reveals across grids.
 */
export function StaggerContainer({
  children,
  className,
  stagger = 0.055,
  delayChildren = 0.02,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.42, ease: EASE_OUT },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Lightweight editorial photo frame wrapper (removed heavy scroll-linked useTransform
 * to eliminate GPU repaint jank on mid-range devices while keeping clean hover lift).
 */
export function ParallaxFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}) {
  return (
    <div
      className={cn(
        "transition-transform duration-500 ease-out hover:-translate-y-1",
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * Zero-re-render Bento SpotlightCard:
 * Updates CSS custom properties directly on the DOM node instead of React state,
 * guaranteeing smooth 60-120fps mouse tracking with zero component re-renders.
 */
export function SpotlightCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={cn(
        "group spotlight-card relative overflow-hidden rounded-3xl border border-surface-border bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-crimson-muted hover:shadow-card-hover",
        className
      )}
    >
      <div aria-hidden="true" className="spotlight-glow pointer-events-none absolute inset-0" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Animated ECG heartbeat waveform inspired directly by the official Nafith logo icon.
 */
export function HeartbeatLine({
  className,
  strokeColor = "#C41E28",
  opacity = 0.75,
}: {
  className?: string;
  strokeColor?: string;
  opacity?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <svg
      width="600"
      height="64"
      viewBox="0 0 600 64"
      fill="none"
      aria-hidden="true"
      className={cn("h-auto w-full max-w-full overflow-visible", className)}
    >
      <path
        d="M0 34 H185 L208 34 L222 14 L238 54 L254 6 L272 58 L286 24 L300 42 L314 34 H600"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={opacity * 0.25}
      />
      <motion.path
        d="M0 34 H185 L208 34 L222 14 L238 54 L254 6 L272 58 L286 24 L300 42 L314 34 H600"
        stroke={strokeColor}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={opacity}
        initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 1.1, ease: EASE_OUT }}
      />
    </svg>
  );
}
