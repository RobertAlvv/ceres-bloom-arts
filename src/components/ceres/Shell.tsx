import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Shell({
  children,
  contentClassName,
}: {
  children: ReactNode;
  contentClassName?: string;
}) {
  return (
    <div className="relative min-h-screen w-full bg-cream/40">
      <div
        className={cn(
          "relative mx-auto min-h-screen w-full max-w-[440px] overflow-x-hidden bg-ivory text-charcoal",
          contentClassName,
        )}
      >
        <div className="paper-grain fixed inset-x-0 top-0 mx-auto h-full w-full max-w-[440px]" />
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}

export function ScreenHeader({
  eyebrow,
  title,
  trailing,
  fontSize = "lg",
}: {
  eyebrow?: string;
  title: string;
  trailing?: ReactNode;
  fontSize?: "sm" | "md" | "lg";
}) {
  return (
    <header className="flex items-end justify-between px-6 pb-6 pt-10">
      <div className="space-y-1">
        {eyebrow ? (
          <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
            {eyebrow}
          </span>
        ) : null}
        <h1
          className={`font-serif leading-none text-olive ${
            fontSize === "sm"
              ? "text-2xl"
              : fontSize === "md"
                ? "text-3xl"
                : "text-4xl"
          }`}
        >
          {title}
        </h1>
      </div>
      {trailing}
    </header>
  );
}