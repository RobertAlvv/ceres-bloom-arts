import type { ReactNode } from "react";

export function Chip({
  children,
  tone = "olive",
  fontSize = "sm",
}: {
  children: ReactNode;
  tone?: "olive" | "gold" | "ivory" | "gold_light" | "gold_white";
  fontSize?: "xs" | "sm" | "md" | "lg";
}) {
  const tones = {
    olive: "bg-olive/8 text-olive border-olive/15",
    gold: "bg-gold/15 text-olive border-gold/30",
    gold_white: "bg-gold/15 text-white border-gold/30",
    ivory: "bg-ivory text-olive border-olive/10",
    gold_light: "bg-gold/15 text-white border-gold/30",
  } as const;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 ${fontSize === "xs" ? "text-[8px]" : fontSize === "sm" ? "text-[10px]" : fontSize === "md" ? "text-[12px]" : "text-[14px]"} font-medium uppercase tracking-[0.18em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}