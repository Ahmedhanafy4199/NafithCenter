import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-crimson text-white shadow-sm hover:bg-brand-crimson-dark active:scale-[0.99]",
        charcoal:
          "bg-brand-charcoal text-white shadow-sm hover:bg-brand-charcoal-dark active:scale-[0.99]",
        outline:
          "border border-surface-border-strong bg-white text-brand-charcoal hover:border-brand-crimson/40 hover:bg-brand-crimson-soft hover:text-brand-crimson",
        soft:
          "bg-brand-crimson-soft text-brand-crimson hover:bg-brand-crimson-muted/60",
        ghost:
          "text-brand-charcoal-soft hover:bg-surface-muted hover:text-brand-charcoal-dark",
        whatsapp:
          "bg-[#1F8A4C] text-white shadow-sm hover:bg-[#19733F] active:scale-[0.99]",
      },
      size: {
        sm: "h-9 px-3.5 text-xs",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
