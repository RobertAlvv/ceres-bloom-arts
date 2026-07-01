
import { createFileRoute, Link } from "@tanstack/react-router";

import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Clock as ClockIcon,
  CreditCard,
  Image as ImageIcon,
  Music2,
  Sparkles,
  Check,
} from "lucide-react";

export function MiniCaminoPreview({
  discipline,
  previousStage,
  currentStage,
  currentStageContent,
  nextStage,
  completedClasses,
  totalClasses,
  progress,
  disciplinesActive,
  currentNodeLabel,
  statusLabel,
}: {
  discipline: string;
  previousStage?: string;
  currentStage?: string;
  currentStageContent?: string;
  nextStage?: string;
  completedClasses: number;
  totalClasses: number;
  progress: number;
  disciplinesActive: number;
  currentNodeLabel: string;
  statusLabel: string;
}) {
  return (
    <Link
      to="/clases"
      search={{ tab: "pensum" }}
      className="block transition-transform active:scale-[0.99]"
    >
      <div className="rounded-[2rem] border border-olive/12 bg-gradient-to-br from-ivory via-ivory to-cream/30 p-5 shadow-sm">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
              Tu camino actual
            </p>
            <h3 className="mt-1 font-serif text-2xl italic leading-tight text-olive">
              {discipline}
            </h3>
            <p className="mt-1 text-sm leading-6 text-charcoal/65">
              {currentStageContent
                ? currentStageContent
                : "Tu progreso se ve aquí de forma clara y directa."}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-[#eff2eb] px-3 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-olive whitespace-nowrap">
            <BookOpen className="size-3.5" strokeWidth={1.8} />
            {statusLabel}
          </div>
        </div>

        <div className="grid grid-cols-[auto,1fr] gap-3">
          <div className="space-y-4">
            {previousStage ? (
              <PathRow
                state="completed"
                title={previousStage}
                subtitle="Completada"
                compact
              />
            ) : null}

            <PathRow
              state="current"
              title={currentStage ?? "Etapa actual"}
              subtitle="Estás aquí"
              body={`Llevas ${completedClasses} de ${totalClasses} clases completadas.`}
              progress={progress}
            />

            {nextStage ? (
              <PathRow
                state="future"
                title={nextStage}
                subtitle="Siguiente etapa"
                compact
              />
            ) : null}
          </div>
        </div>

        <div className="mt-5 h-2 rounded-full bg-cream">
          <div
            className="h-full rounded-full bg-gold transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 text-xs text-charcoal/60">
          <span>
            {completedClasses} de {totalClasses} clases
          </span>
          <span>
            {disciplinesActive > 1 ? `${disciplinesActive} disciplinas activas` : "Disciplina activa"}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-olive/10 pt-3">
          <div className="flex items-center gap-2">
          </div>

          <span className="inline-flex items-center gap-1 text-sm font-medium text-olive">
            Ver tu camino
            <ChevronRight className="size-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function PathDot({ state }: { state: "completed" | "current" | "future" }) {
  if (state === "completed") {
    return (
      <div className="grid size-8 place-items-center rounded-full bg-olive text-ivory shadow-sm">
        <Check className="size-4" strokeWidth={2.5} />
      </div>
    );
  }

  if (state === "current") {
    return (
      <div className="grid size-11 place-items-center rounded-full border-4 border-gold/20 bg-gold text-olive shadow-md">
        <span className="size-3 rounded-full bg-olive animate-pulse" />
      </div>
    );
  }

  return (
    <div className="grid size-8 place-items-center rounded-full border border-dashed border-[#d7cdbd] bg-[#f7f1e6] text-[#b8aa93]">
      <span className="size-2 rounded-full bg-current/50" />
    </div>
  );
}


function PathRow({
  state,
  title,
  subtitle,
  body,
  progress,
  compact = false,
}: {
  state: "completed" | "current" | "future";
  title: string;
  subtitle: string;
  body?: string;
  progress?: number;
  compact?: boolean;
}) {
  const isCurrent = state === "current";

  return (
    <div className={compact ? "opacity-80" : ""}>
      <div className="flex items-start gap-3">
        <div
          className={[
            "mt-1 grid shrink-0 place-items-center rounded-full",
            state === "completed"
              ? "size-5 bg-olive text-ivory"
              : state === "current"
                ? "size-7 bg-gold text-olive ring-4 ring-gold/15"
                : "size-5 border border-dashed border-[#d7cdbd] bg-[#f7f1e6] text-[#b8aa93]",
          ].join(" ")}
        >
          {state === "completed" ? (
            <Check className="size-2.5" strokeWidth={3} />
          ) : state === "current" ? (
            <span className="size-2.5 rounded-full bg-olive" />
          ) : (
            <span className="size-1.5 rounded-full bg-current/50" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/45">
                {subtitle}
              </p>
              <h4
                className={[
                  "mt-1 font-medium",
                  state === "completed"
                    ? "text-olive"
                    : state === "current"
                      ? "text-olive"
                      : "text-charcoal/50",
                ].join(" ")}
              >
                {title}
              </h4>
            </div>
          </div>

          {body ? (
            <p className="mt-1 text-sm leading-6 text-charcoal/60">{body}</p>
          ) : null}

          {isCurrent && typeof progress === "number" ? (
            <div className="mt-3">
              <div className="h-2 rounded-full bg-cream">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-olive via-olive to-gold transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-charcoal/45">
                <span>Avance de la etapa</span>
                <span>{progress}%</span>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}