import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        crimson: "border-brand-crimson-muted bg-brand-crimson-soft text-brand-crimson",
        charcoal: "border-surface-border bg-surface-muted text-brand-charcoal",
        neutral: "border-surface-border bg-white text-brand-charcoal-soft",
        pending: "border-amber-200 bg-amber-50 text-amber-800",
        confirmed: "border-emerald-200 bg-emerald-50 text-emerald-800",
      },
    },
    defaultVariants: {
      variant: "crimson",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
