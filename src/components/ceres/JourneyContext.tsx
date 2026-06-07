import { Sparkles } from "lucide-react";
import { LaurelMark } from "./LaurelMark";

/**
 * JourneyContext — bloque unificado de progreso reutilizable en toda la
 * sección Clases. Materializa los 4 conceptos del sistema:
 *   Estado actual · Progreso · Próximo objetivo · Acción recomendada
 *
 * Variantes:
 *  - "hero"   → fondo cream + laurel, para encabezar pantallas
 *  - "inline" → más compacto, para insertar dentro de cards
 */
export function JourneyContext({
  eyebrow,
  stageName,
  stageProgress,
  nextObjective,
  recommendation,
  variant = "hero",
}: {
  eyebrow?: string;
  stageName: string;
  stageProgress: number;
  nextObjective: string;
  recommendation?: string;
  variant?: "hero" | "inline";
}) {
  const pct = Math.round(stageProgress * 100);
  const wrap =
    variant === "hero"
      ? "rounded-[1.75rem] bg-gradient-to-br from-ivory to-cream/50 p-5 ring-1 ring-olive/10 shadow-soft"
      : "rounded-[1.25rem] bg-cream/30 p-4 ring-1 ring-olive/8";

  return (
    <section className={wrap} aria-label="Tu camino en esta clase">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
            {eyebrow ?? "Etapa actual"}
          </p>
          <h3 className={`mt-1 font-serif italic leading-tight text-olive ${variant === "hero" ? "text-2xl" : "text-lg"}`}>
            {stageName}
          </h3>
        </div>
        {variant === "hero" ? (
          <LaurelMark className="h-2.5 w-12 shrink-0 text-gold/40" />
        ) : null}
      </div>

      <div className="mt-3">
        <div className="mb-1 flex items-baseline justify-between">
          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-charcoal/55">
            Progreso de etapa
          </span>
          <span className="font-serif text-sm italic text-olive">{pct}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-cream">
          <div
            className="h-full rounded-full bg-gradient-to-r from-olive to-gold transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="mt-3 border-t border-olive/10 pt-3">
        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
          Próximo objetivo
        </p>
        <p className="mt-1 text-sm leading-snug text-olive">{nextObjective}</p>
      </div>

      {recommendation ? (
        <div className="mt-3 flex items-start gap-2 rounded-2xl bg-gold/10 p-3 ring-1 ring-gold/25">
          <Sparkles className="mt-0.5 size-3.5 shrink-0 text-gold" strokeWidth={2} />
          <div className="min-w-0">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
              Acción recomendada
            </p>
            <p className="mt-0.5 text-xs leading-snug text-olive">{recommendation}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}