"use client";

import * as React from "react";
import { cn } from "@/utils/cn";

type StatusState = {
  isOpen: boolean;
  label: string;
  sublabel: string;
  isPendingDay?: boolean;
};

/**
 * Computes real-time open/closed status using Asia/Riyadh (Dammam) local time
 * strictly against the confirmed working hours in `src/data/hours.ts`:
 *  - Men: Sat–Thu 07:00–23:00 | Fri 16:00–22:00
 *  - Women: Sat–Thu 14:00–22:00 | Fri closed
 */
function computeDepartmentStatus(dept: "men" | "women"): StatusState {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Riyadh",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === "weekday")?.value || "";
    const hour = parseInt(parts.find((p) => p.type === "hour")?.value || "0", 10);
    const minute = parseInt(parts.find((p) => p.type === "minute")?.value || "0", 10);
    const totalMinutes = (hour === 24 ? 0 : hour) * 60 + minute;
    const isFriday = weekday === "Fri";

    if (dept === "men") {
      if (isFriday) {
        const open = totalMinutes >= 16 * 60 && totalMinutes < 22 * 60;
        return open
          ? { isOpen: true, label: "مفتوح الآن", sublabel: "يغلق 10:00 م" }
          : { isOpen: false, label: "مغلق الآن", sublabel: "الجمعة 4 م – 10 م" };
      }
      const open = totalMinutes >= 7 * 60 && totalMinutes < 23 * 60;
      return open
        ? { isOpen: true, label: "مفتوح الآن", sublabel: "يغلق 11:00 م" }
        : { isOpen: false, label: "مغلق الآن", sublabel: "يفتح 7:00 ص" };
    }

    // Women (closed on Friday)
    if (isFriday) {
      return {
        isOpen: false,
        label: "مغلق الآن",
        sublabel: "السبت – الخميس 2 م – 10 م",
      };
    }
    const open = totalMinutes >= 14 * 60 && totalMinutes < 22 * 60;
    return open
      ? { isOpen: true, label: "مفتوح الآن", sublabel: "يغلق 10:00 م" }
      : { isOpen: false, label: "مغلق الآن", sublabel: "يفتح 2:00 م" };
  } catch {
    return { isOpen: false, label: "تحقق من المواعيد", sublabel: "بتوقيت الدمام" };
  }
}

export function LiveStatusBadge({
  dept,
  compact = false,
  className,
}: {
  dept: "men" | "women";
  compact?: boolean;
  className?: string;
}) {
  const [status, setStatus] = React.useState<StatusState | null>(null);

  React.useEffect(() => {
    setStatus(computeDepartmentStatus(dept));
    const timer = window.setInterval(() => {
      setStatus(computeDepartmentStatus(dept));
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [dept]);

  if (!status) {
    return (
      <span
        className={cn(
          "inline-flex h-6 w-24 animate-pulse rounded-full bg-surface-muted",
          className
        )}
        aria-hidden="true"
      />
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors",
        status.isPendingDay
          ? "border-amber-200 bg-amber-50 text-amber-800"
          : status.isOpen
          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border-surface-border bg-surface-subtle text-brand-charcoal-soft",
        className
      )}
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        {status.isOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
        )}
        <span
          className={cn(
            "relative inline-flex h-2 w-2 rounded-full",
            status.isPendingDay
              ? "bg-amber-500"
              : status.isOpen
              ? "bg-emerald-500"
              : "bg-brand-charcoal-muted/60"
          )}
        />
      </span>
      <span>{status.label}</span>
      {!compact && (
        <span className="border-r border-current/20 pr-2 font-medium opacity-80">
          {status.sublabel}
        </span>
      )}
    </span>
  );
}
