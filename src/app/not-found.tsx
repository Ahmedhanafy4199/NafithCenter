import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export default function NotFound() {
  return (
    <section className="section-padding bg-surface-subtle">
      <div className="container">
        <div className="mx-auto max-w-xl rounded-3xl border border-surface-border bg-white p-10 text-center shadow-card">
          <p className="text-sm font-bold text-brand-crimson">خطأ 404</p>
          <h1 className="mt-3 text-3xl font-bold text-brand-charcoal-dark">
            الصفحة غير موجودة
          </h1>
          <p className="mt-3 text-sm leading-7 text-brand-charcoal-soft sm:text-base">
            يبدو أن الرابط الذي حاولت الوصول إليه غير متوفر أو تم نقله. يمكنك
            العودة إلى الصفحة الرئيسية أو تصفح الأقسام المتاحة.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className={cn(buttonVariants({ variant: "primary", size: "md" }))}
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              <span>العودة إلى الرئيسية</span>
            </Link>
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "outline", size: "md" }))}
            >
              تواصل معنا
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
