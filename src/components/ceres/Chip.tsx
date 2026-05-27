import type { ReactNode } from "react";

export function Chip({
  children,
  tone = "olive",
}: {
  children: ReactNode;
  tone?: "olive" | "gold" | "ivory";
}) {
  const tones = {
    olive: "bg-olive/8 text-olive border-olive/15",
    gold: "bg-gold/15 text-olive border-gold/30",
    ivory: "bg-ivory text-olive border-olive/10",
  } as const;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}