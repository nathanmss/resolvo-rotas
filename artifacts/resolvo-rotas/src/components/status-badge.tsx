import { RouteStatus } from "@/types";
import { cn } from "@/lib/utils";

export function StatusBadge({ status, className }: { status: RouteStatus, className?: string }) {
  const config = {
    draft: { label: "Rascunho", classes: "bg-slate-100 text-slate-600 border-slate-200" },
    optimized: { label: "Otimizada", classes: "bg-blue-50 text-blue-700 border-blue-200" },
    saved: { label: "Salva", classes: "bg-emerald-50 text-emerald-700 border-emerald-200" }
  };

  const { label, classes } = config[status];

  return (
    <span className={cn("px-2.5 py-1 rounded-full text-xs font-semibold border", classes, className)}>
      {label}
    </span>
  );
}
