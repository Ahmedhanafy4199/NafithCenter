import { Info } from "lucide-react";
import { cn } from "@/utils/cn";

export function PlaceholderNotice({
  title = "محتوى قيد التأكيد والمراجعة",
  description,
  className,
}: {
  title?: string;
  description: string;
  className?: string;
}) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-amber-200/90 bg-amber-50/75 px-4 py-3.5 text-sm leading-relaxed text-amber-950",
        className
      )}
    >
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-0.5 text-xs leading-6 text-amber-900/90 sm:text-sm">{description}</p>
      </div>
    </div>
  );
}
