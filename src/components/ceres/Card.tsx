import type { ReactNode } from "react";

export function PremiumCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-[1.5rem] bg-ivory p-5 ring-1 ring-olive/8 shadow-soft ${className}`}
    >
      {children}
    </div>
  );
}

export function OliveCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-olive to-olive-deep pt-6 pb-6 pl-6 pr-6 text-ivory shadow-elevated ${className}`}
    >
      <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full border border-gold/15" />
      <div className="pointer-events-none absolute -left-20 -bottom-24 size-56 rounded-full border border-gold/8" />
      <div className="relative">{children}</div>
    </div>
  );
}