import type { ReactNode } from "react";
import { Info, AlertTriangle, Sparkles } from "lucide-react";

export function AlertBanner({
  tone = "info",
  title,
  detail,
  action,
}: {
  tone?: "info" | "warn" | "soft";
  title: string;
  detail?: string;
  action?: ReactNode;
}) {
  const palette = {
    info: { bg: "bg-cream/50", ring: "ring-olive/10", icon: <Info className="size-4" strokeWidth={1.5} />, accent: "text-olive" },
    warn: { bg: "bg-gold/12", ring: "ring-gold/25", icon: <AlertTriangle className="size-4" strokeWidth={1.5} />, accent: "text-olive" },
    soft: { bg: "bg-ivory", ring: "ring-olive/8", icon: <Sparkles className="size-4" strokeWidth={1.5} />, accent: "text-gold" },
  } as const;
  const p = palette[tone];
  return (
    <div className={`flex items-start gap-3 rounded-2xl ${p.bg} px-4 py-3 ring-1 ${p.ring}`}>
      <span className={`mt-0.5 ${p.accent}`}>{p.icon}</span>
      <div className="flex-1">
        <p className="text-[13px] font-medium text-olive">{title}</p>
        {detail ? <p className="mt-0.5 text-xs leading-relaxed text-charcoal/65">{detail}</p> : null}
      </div>
      {action}
    </div>
  );
}