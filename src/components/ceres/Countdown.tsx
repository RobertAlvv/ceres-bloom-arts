import { useEffect, useState } from "react";

/**
 * Countdown sutil hasta una fecha objetivo. Formato discreto: "2h 14m".
 * Si la fecha ya pasó muestra "En curso".
 */
export function Countdown({ to }: { to: Date }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);

  const diff = to.getTime() - now;
  if (diff <= 0) {
    return (
      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
        <span className="size-1.5 animate-pulse rounded-full bg-gold" />
        En curso
      </span>
    );
  }

  const totalMin = Math.floor(diff / 60_000);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  const label = h > 0 ? `${h}h ${m}m` : `${m}m`;

  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
      <span className="size-1.5 rounded-full bg-gold/70" />
      En {label}
    </span>
  );
}