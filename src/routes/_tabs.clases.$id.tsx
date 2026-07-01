import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  Check,
  Play,
  FileText,
  Headphones,
  TrendingUp,
  Sparkles,
  X,
} from "lucide-react";
import { useMemo, useState, useEffect, useRef, useId, type ReactNode } from "react";
import { OliveCard, PremiumCard } from "@/components/ceres/Card";
import { Chip } from "@/components/ceres/Chip";
import { AttendanceDots } from "@/components/ceres/AttendanceDots";
import {
  attendanceHistory,
  classes,
  classJourney,
  instructorEvolution,
  practiceForObjective,
  CLASS_COPY,
} from "@/lib/mock/data";

type ResourceItem = {
  id: string;
  title: string;
  kind: "video" | "lectura" | "audio";
};



export const Route = createFileRoute("/_tabs/clases/$id")({
  loader: ({ params }) => {
    const c = classes.find((x) => x.id === params.id);
    if (!c) throw notFound();
    return c;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Class"} — CERES` },
      { name: "description", content: loaderData?.description ?? "Detalle de la clase." },
    ],
  }),
  component: ClassDetail,
});

function ClassDetail() {
  const c = Route.useLoaderData();
  const history = attendanceHistory[c.id] ?? [];
  const journey = classJourney[c.id];
  const evolution = instructorEvolution[c.id];
  const practice = practiceForObjective[c.id];

  const [planOpen, setPlanOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [attendanceOpen, setAttendanceOpen] = useState(false);
  const [resourceOpen, setResourceOpen] = useState(false);
  const [evolutionHistoryOpen, setEvolutionHistoryOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState<ResourceItem | null>(null);

  const attendancePct = Math.round(c.attendance * 100);
  const previousMonthPct = Math.max(0, attendancePct - 8);
  const stagePct = journey ? Math.round(journey.stageProgress * 100) : 0;
  const nextSessionLabel = c.nextSession.replace(/^Hoy,?\s*/i, "");

  const currentObjective = journey?.nextObjective ?? c.objectives[0] ?? "Objetivo en curso";
  const laterObjective = useMemo(() => {
    if (!journey?.upcomingInClass?.length) return "Sigue consolidando lo trabajado hoy.";
    return journey.upcomingInClass.find((item) => item !== journey.nextObjective) ?? journey.upcomingInClass[0];
  }, [journey]);

  const recommendedPractice =
    practice?.items.find((item) => item.kind === "video") ?? practice?.items[0] ?? null;

  const secondaryPractices =
    practice?.items.filter((item) => item.id !== recommendedPractice?.id) ?? [];

  return (
    <>
      <header className="relative px-6 pt-6">
        <Link
          to="/clases"
          aria-label="Volver a clases"
          className="absolute left-6 top-6 inline-flex min-h-10 min-w-10 items-center justify-center rounded-full bg-cream/60 px-2.5 text-olive ring-1 ring-olive/10"
        >
          <ChevronLeft className="size-5" strokeWidth={1.5} />
        </Link>

        <div className="mx-auto max-w-[19rem] space-y-1.5 pt-12 text-center">
          <Chip tone="gold" fontSize="xs">
            {c.discipline} · {c.level}
          </Chip>
          <h1 className="pt-1.5 font-serif text-[2rem] italic leading-tight text-olive text-balance">
            {c.title}
          </h1>
          <p className="text-sm text-charcoal/60">{c.teacher}</p>
        </div>
      </header>

      <main className="space-y-4 px-6 pb-8 pt-6">
                <section>
          <OliveCard className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-gold">
                  Próxima sesión
                </p>
                <p className="mt-1 font-serif text-lg text-ivory text-balance">
                  Hoy · {nextSessionLabel}
                </p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-ivory/65">
                  {c.studio}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setAttendanceOpen(true)}
                className="rounded-full bg-gold px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-olive"
              >
                <Check className="-mt-px mr-1 inline size-3.5" strokeWidth={3} />
                Confirmar asistencia
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <button
                type="button"
                onClick={() => setDetailsOpen(true)}
                className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold underline-offset-4 hover:underline"
              >
                {CLASS_COPY.viewDetails}
                <ChevronRight className="size-3.5" strokeWidth={2.25} />
              </button>
            </div>
          </OliveCard>
        </section>

        {journey ? (
          
          <section className="space-y-2">
            <div className="flex items-center justify-between gap-3 px-1">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                Tu avance en Sāmāntā
              </p>
              <button
                type="button"
                onClick={() => setPlanOpen(true)}
                className="text-[10px] font-semibold uppercase tracking-[0.18em] text-olive/70 underline-offset-4 hover:underline"
              >
                {CLASS_COPY.viewPlan}
              </button>
            </div>

            <PremiumCard className="space-y-4 bg-cream/30 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Progreso de etapa
                  </p>
                  <p className="mt-1 font-serif text-xl italic leading-tight text-olive text-balance">
                    {journey.stageName} · {stagePct}% completado
                  </p>
                </div>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-olive/8">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-olive to-gold transition-[width] duration-300"
                  style={{ width: `${stagePct}%` }}
                />
              </div>

 
            </PremiumCard>
          </section>
        ) : null}

 

        {practice ? (
          <ExpandableCard
            title="Continúa avanzando"
            subtitle="Recursos para reforzar tu avance"
            preview={
              <div className="mt-1 flex items-center gap-2">
                <span className="text-xs text-charcoal/60">
                  {practice.items.length} recursos disponibles.
                </span>
              </div>
            }
          >
            <div className="space-y-3 pt-1">
              {recommendedPractice ? (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedResource(recommendedPractice);
                    setResourceOpen(true);
                  }}
                  className="flex w-full items-center gap-3 rounded-2xl bg-gold/10 px-3 py-3 text-left ring-1 ring-gold/20 transition-colors hover:bg-gold/15"
                >
                  <span className="flex size-10 items-center justify-center rounded-full bg-ivory text-olive ring-1 ring-olive/10">
                    {recommendedPractice.kind === "video" ? (
                      <Play className="size-4" strokeWidth={1.5} />
                    ) : recommendedPractice.kind === "audio" ? (
                      <Headphones className="size-4" strokeWidth={1.5} />
                    ) : (
                      <FileText className="size-4" strokeWidth={1.5} />
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                      Recomendado hoy
                    </p>
                    <p className="truncate text-sm text-olive">{recommendedPractice.title}</p>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
                      {kindToLabel(recommendedPractice.kind)}
                    </p>
                  </div>

                  <ChevronRight className="size-3.5 text-olive/60" strokeWidth={2} />
                </button>
              ) : null}

              {secondaryPractices.length > 0 ? (
                <div className="space-y-2 border-t border-olive/10 pt-3">
                  {secondaryPractices.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedResource(item);
                        setResourceOpen(true);
                      }}
                      className="flex w-full items-center gap-3 rounded-2xl px-2 py-2 text-left transition-colors hover:bg-ivory"
                    >
                      <span className="flex size-9 items-center justify-center rounded-full bg-ivory text-olive ring-1 ring-olive/10">
                        {item.kind === "video" ? (
                          <Play className="size-4" strokeWidth={1.5} />
                        ) : item.kind === "audio" ? (
                          <Headphones className="size-4" strokeWidth={1.5} />
                        ) : (
                          <FileText className="size-4" strokeWidth={1.5} />
                        )}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm text-olive">{item.title}</p>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-gold">
                          {kindToLabel(item.kind)}
                        </p>
                      </div>

                      <ChevronRight className="size-3.5 text-olive/60" strokeWidth={2} />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </ExpandableCard>
        ) : null}

        <ExpandableCard
          title={CLASS_COPY.consistency}
          subtitle="Asistencia y tendencia"
          preview={
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="font-serif text-[1.6rem] italic leading-none text-olive">
                {attendancePct}%
              </span>
              <span className="text-xs text-charcoal/60">{CLASS_COPY.attendanceSuffix}</span>
              <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-green-700">
                <TrendingUp className="size-3" strokeWidth={2} />
                +8% respecto al mes anterior
              </span>
            </div>
          }
        >
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-gold">
                  Últimas 6 sesiones
                </p>
                <p className="mt-1 text-[10px] text-charcoal/55">Mes anterior: {previousMonthPct}%</p>
              </div>

              <AttendanceDots history={history} />
            </div>

            <div className="flex flex-wrap gap-2 border-t border-olive/10 pt-2.5 text-[9px] uppercase tracking-[0.18em] text-charcoal/55">
              <span>● Presente</span>
              <span>◐ Parcial</span>
              <span>○ Ausente</span>
            </div>
          </div>
        </ExpandableCard>
      </main>

      <BottomSheet
        open={planOpen}
        onClose={() => setPlanOpen(false)}
        title="Plan de progresión"
        subtitle={journey ? journey.stageName : "Detalle de ruta"}
      >
        {journey ? (
          <div className="space-y-4">
            <div className="rounded-2xl bg-cream/40 p-4 ring-1 ring-olive/8">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                Etapa actual
              </p>
              <p className="mt-1 font-serif text-xl italic text-olive text-balance">
                {journey.stageName} · {stagePct}% completado
              </p>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-olive/8">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-olive to-gold"
                  style={{ width: `${stagePct}%` }}
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl bg-ivory p-4 ring-1 ring-olive/10">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Objetivo actual
                </p>
                <p className="mt-1 text-sm leading-relaxed text-olive">{journey.nextObjective}</p>
              </div>

              <div className="rounded-2xl bg-cream/35 p-4 ring-1 ring-olive/8">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Evidencia ya lograda
                </p>
                <ul className="mt-2 space-y-1.5">
                  {journey.completedInClass.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-olive">
                      <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2.75} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-ivory p-4 ring-1 ring-olive/10">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Siguiente paso
                </p>
                <ul className="mt-2 space-y-1.5">
                  {journey.upcomingInClass.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-charcoal/75">
                      <span className="mt-1.5 size-2 shrink-0 rounded-full bg-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-gold/10 p-4 ring-1 ring-gold/20">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Recomendación semanal
                </p>
                <p className="mt-1 text-sm leading-relaxed text-charcoal/75">
                  {journey.recommendation}
                </p>
              </div>

              <Link
                to="/clases"
                search={{ tab: "pensum" } as never}
                className="flex items-center justify-between rounded-2xl bg-olive px-4 py-3 text-ivory ring-1 ring-olive/10"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                  Ver pensum completo
                </span>
                <ChevronRight className="size-4" strokeWidth={2.25} />
              </Link>
            </div>
          </div>
        ) : null}
      </BottomSheet>

      <BottomSheet
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        title="Detalles de la clase"
        subtitle={c.title}
      >
        <div className="space-y-3">
          <DetailRow label="Disciplina" value={c.discipline} />
          <DetailRow label="Nivel" value={c.level} />
          <DetailRow label="Horario" value={c.schedule} />
          <DetailRow label="Salón" value={c.studio} />
          <DetailRow label="Instructor" value={c.teacher} />

          <div className="rounded-2xl bg-cream/35 p-4 ring-1 ring-olive/8">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
              Descripción
            </p>
            <p className="mt-1 text-sm leading-relaxed text-charcoal/75">{c.description}</p>
          </div>
        </div>
      </BottomSheet>

      <BottomSheet
        open={attendanceOpen}
        onClose={() => setAttendanceOpen(false)}
        title="Confirmar asistencia"
        subtitle="Sesión de hoy"
      >
        <div className="space-y-4">
          <div className="rounded-2xl bg-olive/8 p-4 ring-1 ring-olive/10">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
              Próxima sesión
            </p>
            <p className="mt-1 font-serif text-xl italic text-olive text-balance">
              Hoy · {nextSessionLabel}
            </p>
            <p className="mt-1 text-sm text-charcoal/75">{c.studio}</p>
          </div>

          <div className="grid gap-2">
            <button
              type="button"
              onClick={() => setAttendanceOpen(false)}
              className="rounded-2xl bg-gold px-4 py-3 text-sm font-semibold text-olive ring-1 ring-gold/30"
            >
              Marcar como presente
            </button>
            <button
              type="button"
              onClick={() => setAttendanceOpen(false)}
              className="rounded-2xl bg-ivory px-4 py-3 text-sm font-semibold text-olive ring-1 ring-olive/10"
            >
              Cerrar
            </button>
          </div>
        </div>
      </BottomSheet>

      <BottomSheet
        open={resourceOpen}
        onClose={() => {
          setResourceOpen(false);
          setSelectedResource(null);
        }}
        title={selectedResource?.title ?? "Recurso"}
        subtitle={selectedResource ? kindToLabel(selectedResource.kind) : "Material complementario"}
      >
        {selectedResource ? (
          <div className="space-y-4">
            <div className="rounded-2xl bg-cream/35 p-4 ring-1 ring-olive/8">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                Recurso seleccionado
              </p>
              <p className="mt-1 text-sm leading-relaxed text-charcoal/75">
                Este material acompaña el objetivo de la semana y sirve como refuerzo fuera de clase.
              </p>
            </div>

            <div className="rounded-2xl bg-ivory p-4 ring-1 ring-olive/10">
              <DetailRow label="Tipo" value={kindToLabel(selectedResource.kind)} />
              <DetailRow label="Título" value={selectedResource.title} />
            </div>

            <button
              type="button"
              onClick={() => setResourceOpen(false)}
              className="w-full rounded-2xl bg-olive px-4 py-3 text-sm font-semibold text-ivory ring-1 ring-olive/10"
            >
              Entendido
            </button>
          </div>
        ) : null}
      </BottomSheet>

      <BottomSheet
        open={evolutionHistoryOpen}
        onClose={() => setEvolutionHistoryOpen(false)}
        title="Historial de observaciones"
        subtitle="Evolución con tu instructor"
      >
        {evolution ? (
          <div className="space-y-3">
            <div className="rounded-2xl bg-olive/8 p-4 ring-1 ring-olive/10">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                Resumen actual
              </p>
              <p className="mt-1 text-sm leading-relaxed text-charcoal/75">
                {evolution.history[0]?.note ?? "Sin observaciones todavía."}
              </p>
            </div>

            <ol className="space-y-3 border-l border-olive/12 pl-4">
              {evolution.history.map((h, i) => (
                <li key={`${h.date}-${i}`} className="relative">
                  <span className="absolute -left-[1.15rem] top-1 size-2.5 rounded-full bg-gold" />
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                    {h.date}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-olive">{h.note}</p>
                </li>
              ))}
            </ol>

            <button
              type="button"
              onClick={() => setEvolutionHistoryOpen(false)}
              className="w-full rounded-2xl bg-ivory px-4 py-3 text-sm font-semibold text-olive ring-1 ring-olive/10"
            >
              Cerrar
            </button>
          </div>
        ) : null}
      </BottomSheet>
    </>
  );
}

function kindToLabel(kind: "video" | "lectura" | "audio") {
  if (kind === "video") return "Video";
  if (kind === "audio") return "Audio";
  return "Lectura";
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-olive/8 py-2 last:border-0">
      <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
        {label}
      </span>
      <span className="max-w-[60%] text-right font-serif text-[15px] italic text-olive text-balance">
        {value}
      </span>
    </div>
  );
}

export function ExpandableCard({
  title,
  subtitle,
  preview,
  children,
  defaultOpen = false,
  action,
  toggleLabel = "Ver más",
}: {
  title: string;
  subtitle?: string;
  preview?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  action?: { label: string; onClick: () => void };
  toggleLabel?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);

  const hasAction = !!action;

  return (
    <section>
      <PremiumCard className="space-y-3 bg-cream/30 p-4">
        
        {/* HEADER */}
        <div
          className={
            hasAction
              ? "space-y-1"
              : "flex items-start justify-between gap-1"
          }
        >
          
          {/* LEFT CONTENT */}
          <div className={hasAction ? "min-w-0" : "min-w-0 flex-1"}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold break-words">
              {title}
            </p>

            {subtitle ? (
              <p className="mt-1 text-sm text-charcoal/65 break-words">
                {subtitle}
              </p>
            ) : null}

            {preview ? <div className="mt-2">{preview}</div> : null}
          </div>

          {/* RIGHT ACTIONS (solo si existe action o toggle) */}
          <div className="flex shrink-0 justify-between gap-3">
            
            {action ? (
              <button
                type="button"
                onClick={action.onClick}
                className="inline-flex min-h-11 items-center rounded-full bg-transparent text-[10px] font-semibold uppercase tracking-[0.18em] text-olive/70 underline-offset-4 hover:underline"
              >
                {action.label}
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? `Ocultar ${title}` : `Ver más ${title}`}
              className="inline-flex min-h-11 min-w-11 items-center gap-1.5 rounded-full bg-ivory px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive ring-1 ring-olive/10"
            >
              <span className="whitespace-nowrap">
                {open ? "Ocultar" : toggleLabel}
              </span>

              <ChevronDown
                className={`size-4 shrink-0 text-charcoal/55 transition-transform ${
                  open ? "rotate-180" : ""
                }`}
                strokeWidth={2}
              />
            </button>
          </div>
        </div>

        {/* CONTENT */}
        {open ? (
          <div className="border-t border-olive/10 pt-3">
            {children}
          </div>
        ) : null}
      </PremiumCard>
    </section>
  );
}

function BottomSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const titleId = useId();
  const descriptionId = useId();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousActiveElementRef.current = document.activeElement as HTMLElement | null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);

    const id = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousActiveElementRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-charcoal/45" aria-hidden="true" onClick={onClose} />

      <div className="absolute inset-x-0 bottom-0 flex justify-center">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={subtitle ? descriptionId : undefined}
          className="
            mx-auto flex w-full max-w-md flex-col overflow-hidden
            rounded-t-[2rem] bg-ivory shadow-elevated ring-1 ring-olive/10
            max-h-[calc(100dvh-1rem)]
          "
        >
          <div className="flex shrink-0 items-start justify-between gap-3 px-5 pb-3 pt-4">
            <div className="min-w-0">
              <p id={titleId} className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                {title}
              </p>
              {subtitle ? (
                <p id={descriptionId} className="mt-1 text-sm text-charcoal/60">
                  {subtitle}
                </p>
              ) : null}
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-cream/70 text-olive ring-1 ring-olive/10"
              aria-label="Cerrar"
            >
              <X className="size-4" strokeWidth={2} />
            </button>
          </div>

          <div
            className="
              min-h-0 flex-1 overflow-y-auto overscroll-contain
              px-5 pt-2 pb-[calc(env(safe-area-inset-bottom)+100px)]
              [-webkit-overflow-scrolling:touch]
            "
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}