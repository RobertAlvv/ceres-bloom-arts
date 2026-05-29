import type { ReactNode } from "react";

export function Timeline({
  items,
}: {
  items: { id: string; date: string; title: string; detail?: string; icon?: ReactNode }[];
}) {
  return (
    <ol className="relative space-y-5 border-l border-olive/12 pl-5">
      {items.map((it) => (
        <li key={it.id} className="relative">
          <span className="absolute -left-[26px] top-1.5 flex size-3 items-center justify-center rounded-full bg-ivory ring-1 ring-gold/40">
            <span className="size-1.5 rounded-full bg-gold" />
          </span>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">{it.date}</p>
          <p className="mt-1 font-serif text-lg italic leading-tight text-olive">{it.title}</p>
          {it.detail ? <p className="mt-1 text-xs text-charcoal/60">{it.detail}</p> : null}
        </li>
      ))}
    </ol>
  );
}