import type { ReactNode } from "react";
import { LaurelMark } from "./LaurelMark";

export function EmptyState({
  title,
  detail,
  icon,
}: {
  title: string;
  detail?: string;
  icon?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
      <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-cream/60 text-olive/60 ring-1 ring-olive/8">
        {icon ?? <LaurelMark className="h-3 w-9 text-gold/60" />}
      </div>
      <p className="font-serif text-xl italic text-olive">{title}</p>
      {detail ? <p className="mt-1 max-w-[22ch] text-xs leading-relaxed text-charcoal/55">{detail}</p> : null}
    </div>
  );
}