import type { EventItem } from "@/lib/mock/data";

export function StatusPill({
  status,
  variant = "light",
}: {
  status: EventItem["status"];
  variant?: "light" | "dark";
}) {
  const map: Record<EventItem["status"], { label: string; light: string; dark: string }> = {
    upcoming: {
      label: "Próximo",
      light: "bg-olive/8 text-olive border-olive/15",
      dark: "bg-ivory/10 text-ivory border-ivory/20",
    },
    reserved: {
      label: "Reservado",
      light: "bg-gold/15 text-olive border-gold/30",
      dark: "bg-gold/20 text-gold border-gold/30",
    },
    confirmed: {
      label: "Confirmado",
      light: "bg-olive text-ivory border-olive",
      dark: "bg-gold text-olive border-gold",
    },
    limited: {
      label: "Cupos limitados",
      light: "bg-gold/10 text-gold border-gold/40",
      dark: "bg-gold/20 text-gold border-gold/40",
    },
    past: {
      label: "Finalizado",
      light: "bg-charcoal/5 text-charcoal/55 border-charcoal/10",
      dark: "bg-ivory/5 text-ivory/60 border-ivory/10",
    },
  };
  const m = map[status];
  const cls = variant === "dark" ? m.dark : m.light;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] ${cls}`}
    >
      <span className="size-1 rounded-full bg-current opacity-70" />
      {m.label}
    </span>
  );
}