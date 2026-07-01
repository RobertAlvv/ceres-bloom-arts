import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState, ReactNode,  useId, useRef } from "react";
import type { CSSProperties, HTMLAttributes, PropsWithChildren } from "react";
import { ScreenHeader } from "@/components/ceres/Shell";
import { Chip } from "@/components/ceres/Chip";
import { PremiumCard } from "@/components/ceres/Card";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import {
  MapPin,
  Clock,
  ChevronLeft,
  ChevronRight, 
  X,
  ChevronDown,
  SlidersHorizontal, 
} from "lucide-react";
import {
  attendanceLog,
  classes,
  classJourney,
  historyByMonth, 
  sessionHistory,
  upcomingSessions, 
  CLASS_COPY,
  getStageDisplay
} from "@/lib/mock/data";
import { PensumScreen } from "@/components/ceres/MiCamino";

export const Route = createFileRoute("/_tabs/clases/")({
  head: () => ({
    meta: [
      { title: "Clases — CERES Arts Company" },
      { name: "description", content: "Tus clases inscritas y horarios." },
    ],
  }),
  component: ClassesScreen,
});

const TABS = ["Mis clases", "Historial", "Pensum"] as const;
type Tab = (typeof TABS)[number];

function ClassesScreen() {
  const [tab, setTab] = useState<Tab>("Mis clases");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const t = params.get("tab");
    if (t === "pensum") setTab("Pensum");
    else if (t === "historial") setTab("Historial");
  }, []);

  return (
    <>
      <ScreenHeader eyebrow="Tu pista" title="Sigue creando tu movimiento" fontSize="md"/>

      <div className="px-6 pt-1">
        <div className="flex gap-1 rounded-full bg-cream/60 p-[3px] ring-1 ring-olive/8">
          {TABS.map((t) => {
            const active = t === tab;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`flex-1 rounded-full py-1.5 text-[11px] font-semibold tracking-[0.04em] transition-colors ${
                  active ? "bg-olive text-ivory shadow-sm" : "text-olive/70"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <main className="space-y-4 px-6 pt-5 pb-8">
        {tab === "Mis clases" ? <MisClases /> : null}
        {tab === "Historial" ? <HistorialPanel /> : null}
        {tab === "Pensum" ? <PensumPanel /> : null}
      </main>
    </>
  );
}

 


function MisClases() {
  const [selectedFilter, setSelectedFilter] = useState<string>("Todo");

  const todayClass =
    classes.find((c) => c.nextSession.toLowerCase().startsWith("hoy")) ?? classes[0];

  const todayJourney = classJourney[todayClass.id];
  const todayStagePct = todayJourney ? Math.round(todayJourney.stageProgress * 100) : 0;
  const todayStageLabel = todayJourney
    ? getStageDisplay(todayJourney.stageName, "short")
    : "Etapa actual";

  const otherClasses = classes.filter((c) => c.id !== todayClass.id);

  const agendaFilters = useMemo(() => {
    const unique = Array.from(new Set(upcomingSessions.map((session) => session.day)));
    return ["Todo", ...unique];
  }, []);

  const agendaSessions = useMemo(() => {
    if (selectedFilter === "Todo") {
      return upcomingSessions.slice(0, 3);
    }

    return upcomingSessions.filter((session) => session.day === selectedFilter);
  }, [selectedFilter]);

  return (
    <>
      <section className="space-y-2">
        <SectionHeader eyebrow="Hoy en tu camino" />

        <SessionHeroCard
          classTitle={todayClass.title}
          sessionLabel={todayClass.nextSession}
          objectiveLabel={todayJourney?.nextObjective ?? "Objetivo actual"}
          stageLabel={todayStageLabel}
          stageProgress={todayStagePct}
          completedObjectives={todayJourney?.completedInClass?.length ?? 0}
          remainingObjectives={todayJourney?.upcomingInClass?.length ?? 0}
          recommendation={todayJourney?.recommendation}
          onAction={() => {}}
        />
      </section>

      <section className="pt-2">
        <SectionHeader eyebrow="Tus clases" />

        <div className="space-y-3">
          {otherClasses.map((c) => {
            const j = classJourney[c.id];
            const stagePct = j ? Math.round(j.stageProgress * 100) : 0;
            const stageLabel = j ? getStageDisplay(j.stageName, "short") : "Etapa actual";

            return (
              <Link
                key={c.id}
                to="/clases/$id"
                params={{ id: c.id }}
                className="block transition-transform active:scale-[0.99]"
              >
                <PremiumCard className="space-y-3 bg-cream/30">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Chip tone="gold">{c.discipline}</Chip>

                      <h3 className="mt-2 font-serif text-xl italic leading-tight text-olive">
                        {c.title}
                      </h3>

                      <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-charcoal/55">
                        {c.nextSession}
                      </p>
                    </div>

                    <ChevronRight
                      className="mt-1 size-4 shrink-0 text-olive/35"
                      strokeWidth={1.6}
                    />
                  </div>

                  {j ? (
                    <div className="space-y-2 rounded-2xl bg-cream/35 p-3 ring-1 ring-olive/8">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                          {stageLabel}
                        </p>

                        <span className="font-serif text-sm italic text-olive">
                          {stagePct}%
                        </span>
                      </div>

                      <ProgressBar
                        value={stagePct}
                        tone="olive"
                        size="sm"
                        percentPlacement="hidden"
                      />

                      <p className="text-[11px] leading-snug text-olive/80">
                        <span className="font-semibold uppercase tracking-[0.15em] text-gold">
                          {CLASS_COPY.objectiveCurrent} ·
                        </span>{" "}
                        {j.nextObjective}
                      </p>
                    </div>
                  ) : null}

                  <div className="flex items-center justify-between border-t border-olive/8 pt-3 text-[10px] text-charcoal/55">
                    <span>{c.teacher}</span>
                    <span>{c.studio}</span>
                    <span>
                      {Math.round(c.attendance * 100)}% {CLASS_COPY.attendance.toLowerCase()}
                    </span>
                  </div>
                </PremiumCard>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="pt-4">
        <SectionHeader eyebrow="Tu semana" />

        <PremiumCard className="space-y-4 bg-cream/30">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                Próximos encuentros
              </p>
              <p className="mt-1 text-xs leading-relaxed text-charcoal/55">
                Sesiones complementarias de tu ruta. Toca un día para filtrar.
              </p>
            </div>

            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] ${
                selectedFilter === "Todo"
                  ? "bg-olive/8 text-olive"
                  : "bg-olive text-ivory"
              }`}
            >
              {selectedFilter === "Todo" ? "Vista previa" : "Filtrado"}
            </span>
          </div>

          <MiniWeekCalendar
            filters={agendaFilters}
            selectedFilter={selectedFilter}
            onSelect={setSelectedFilter}
          />

          <div className="space-y-2">
            {agendaSessions.length === 0 ? (
              <p className="py-3 text-center text-xs text-charcoal/55">
                Sin clases programadas este día.
              </p>
            ) : (
              agendaSessions.map((session) => (
                <div
                  key={session.id}
                  className="rounded-2xl bg-ivory/60 p-3 ring-1 ring-olive/8"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-14 shrink-0 text-center">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                        {session.day}
                      </p>
                      <p className="mt-0.5 font-serif text-sm italic text-olive">
                        {session.date}
                      </p>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-serif text-[15px] italic text-olive">
                        {session.classTitle}
                      </p>

                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[10px] text-charcoal/55">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3" strokeWidth={1.5} />
                          {session.studio}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="size-3" strokeWidth={1.5} />
                          {session.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </PremiumCard>
      </section>
    </>
  );
}

function SessionHeroCard({
  classTitle,
  sessionLabel,
  objectiveLabel,
  stageLabel,
  stageProgress,
  completedObjectives,
  remainingObjectives,
  recommendation,
  onAction,
}: {
  classTitle: string;
  sessionLabel: string;
  objectiveLabel: string;
  stageLabel: string;
  stageProgress: number;
  completedObjectives: number;
  remainingObjectives: number;
  recommendation?: string;
  onAction: () => void;
}) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-olive to-olive-deep p-5 text-ivory shadow-elevated">
      <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full border border-gold/15" />
      <div className="pointer-events-none absolute -left-20 -bottom-24 size-56 rounded-full border border-gold/8" />

      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
              Clase activa · {sessionLabel}
            </p>

            <h3 className="mt-1 font-serif text-2xl italic leading-tight text-ivory">
              {classTitle}
            </h3>
          </div>

          <Chip tone="gold_light">Activa</Chip>
        </div>

        <div className="mt-4 rounded-2xl border border-ivory/10 bg-ivory/5 p-3">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
            {CLASS_COPY.objectiveCurrent}
          </p>
          <p className="mt-1 text-sm leading-snug text-ivory/90">{objectiveLabel}</p>
        </div>

        <div className="mt-3 rounded-2xl border border-ivory/10 bg-ivory/5 p-3">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
              {stageLabel}
            </p>
            <span className="font-serif text-sm italic text-ivory">{stageProgress}%</span>
          </div>

          <div className="mt-2">
            <ProgressBar
              value={stageProgress}
              tone="gold"
              size="sm"
              percentPlacement="hidden"
            />
          </div>

          <p className="mt-2 text-[11px] leading-snug text-ivory/80">
            {remainingObjectives} objetivos para completar {stageLabel}
          </p>
        </div>

        {recommendation ? (
          <div className="mt-3 inline-flex w-full items-center gap-2 rounded-full border border-[#3f5c46] bg-[#31402f] px-4 py-2 text-xs font-medium text-ivory/85">
            <span className="size-2 rounded-full bg-[#4cc389]" />
            {recommendation}
          </div>
        ) : null}

        <button
          type="button"
          onClick={onAction}
          className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-gold py-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-olive"
        >
          Ver progreso de esta clase
        </button>

        <div className="mt-3 flex items-center justify-between text-[11px] text-ivory/70">
          <span>{completedObjectives} objetivos impulsados en esta clase</span>
          <span>Etapa viva</span>
        </div>
      </div>
    </div>
  );
}

function ProgressBar({
  value,
  tone = "olive",
  size = "sm",
  percentPlacement = "hidden",
}: {
  value: number;
  tone?: "olive" | "gold" | "green";
  size?: "sm" | "md";
  percentPlacement?: "inline" | "right" | "hidden";
}) {
  const trackHeight = size === "sm" ? "h-2" : "h-2.5";

  const fillClass =
    tone === "gold"
      ? "bg-gradient-to-r from-gold to-ivory"
      : tone === "green"
        ? "bg-success"
        : "bg-gradient-to-r from-olive to-gold";

  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div className="space-y-2">
      {percentPlacement === "inline" ? (
        <div className="flex items-center justify-between text-[11px] text-charcoal/45">
          <span>Avance</span>
          <span>{safeValue}%</span>
        </div>
      ) : null}

      <div className={`overflow-hidden rounded-full bg-cream ${trackHeight}`}>
        <div
          className={`h-full rounded-full transition-all ${fillClass}`}
          style={{ width: `${safeValue}%` }}
        />
      </div>

      {percentPlacement === "right" ? (
        <div className="flex items-center justify-between text-[11px] text-charcoal/45">
          <span>Avance</span>
          <span>{safeValue}%</span>
        </div>
      ) : null}
    </div>
  );
}

function MiniWeekCalendar({
  filters,
  selectedFilter,
  onSelect,
}: {
  filters: string[];
  selectedFilter: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div className="rounded-2xl bg-ivory/55 p-2 ring-1 ring-olive/8">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {filters.map((filter) => {
          const active = filter === selectedFilter;

          return (
            <button
              key={filter}
              type="button"
              onClick={() => onSelect(filter)}
              className={`min-w-[68px] shrink-0 rounded-2xl px-3 py-2 text-center transition-colors ${
                active ? "bg-olive text-ivory shadow-sm" : "bg-transparent text-olive/60"
              }`}
            >
              <div className="text-[9px] font-semibold uppercase tracking-[0.2em]">
                {filter}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}



type FilterId = "todas" | "asistidas" | "ausencias";
type ViewMode = "global" | "style";
type SessionStatus = "present" | "absent";

type SessionItem = (typeof sessionHistory)[number];
type SessionRecord = SessionItem & { status: SessionStatus };

const COPY = {
  scopeGlobal: "Resumen general · últimas 10 sesiones",
  scopeMonth: "Mes calendario",
  monthComparison: "vs mes anterior",
  filtersTitle: "Filtros",
  filtersSubtitle: "Organiza la vista y el estado del historial.",
  filtersAll: "Todas",
  filtersPresent: "Solo asistidas",
  filtersAbsent: "Solo ausencias",
  viewGlobal: "Global",
  viewStyle: "Por estilo",
  viewGlobalHint: "Global: hábito general",
  viewStyleHint: "Por estilo: progreso técnico",
  emptyFilter: "Sin sesiones para este filtro.",
  emptyAbsencesTitle: "No hay ausencias en esta vista",
  emptyAbsencesBody:
    "Cambia a “Todas” para revisar el historial completo o ajusta el filtro actual.",
  monthSessionsSuffix: "sesiones",
  presentLabel: "Presente",
  absentLabel: "Ausente",
  monthlySummaryLabel: "Resumen mensual",
  groupByStyleHint: "Agrupación por disciplina",
  groupByMonthHint: "Agrupación por mes",
  detailHintPresent: "Sesión completada",
  detailHintAbsent: "Sesión ausente",
  presentDetailBody:
    "Sesión completada. Puedes usar esta referencia como apoyo para tu próxima práctica.",
  absentDetailBody:
    "Sesión marcada como ausente. Revisa este estilo para retomar el contenido trabajado.",
  fallbackMonth: "Este mes",
  listScopePrefix: "Mostrando",
  sectionToggleMore: "Ver más",
  sectionToggleLess: "Ocultar sesiones",
  currentSelection: "Selección actual",
  filtersDone: "Listo",
  monthlyDeltaLabel: "Comparado con septiembre",
  historyTitle: "Historial",
} as const;

const FILTERS: Array<{ id: FilterId; label: string }> = [
  { id: "todas", label: COPY.filtersAll },
  { id: "asistidas", label: COPY.filtersPresent },
  { id: "ausencias", label: COPY.filtersAbsent },
];

const VIEW_MODES: Array<{ id: ViewMode; label: string }> = [
  { id: "global", label: COPY.viewGlobal },
  { id: "style", label: COPY.viewStyle },
];

const PREVIEW_LIMIT = 3;

const CLAMP_2_LINES: CSSProperties = {
  display: "-webkit-box",
  WebkitBoxOrient: "vertical",
  WebkitLineClamp: 2,
  overflow: "hidden",
};

function HistoryPremiumCard({
  className = "",
  children,
  ...props
}: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      {...props}
      className={`rounded-[1.5rem] border border-olive/10 bg-ivory p-4 shadow-[0_8px_30px_rgba(36,32,24,0.06)] ${className}`}
    >
      {children}
    </div>
  );
}

function formatPct(value?: number | null) {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  const normalized = value <= 1 ? value * 100 : value;
  return `${Math.round(normalized)}%`;
}

function getMonthLabel(date: string) {
  const raw = (date.split(",")[0] || date).replace(/^\d+\s+/, "").trim();
  return raw ? raw.charAt(0).toUpperCase() + raw.slice(1) : COPY.fallbackMonth;
}

function getStyleLabel(classTitle: string) {
  const [firstPart] = classTitle.split(/[·—-]/);
  const cleaned = (firstPart || classTitle).trim();
  return cleaned || "Otros";
}

function getCompactViewLabel(viewMode: ViewMode) {
  return viewMode === "global" ? COPY.viewGlobal : COPY.viewStyle;
}

function getCompactFilterLabel(filter: FilterId) {
  if (filter === "todas") return COPY.filtersAll;
  if (filter === "asistidas") return "Asistidas";
  return "Ausencias";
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
      <div
        className="absolute inset-0 bg-charcoal/45"
        aria-hidden="true"
        onClick={onClose}
      />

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
              <p
                id={titleId}
                className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold"
              >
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

function HistoryFiltersSheet({
  open,
  selectedViewMode,
  selectedFilter,
  onClose,
  onChangeViewMode,
  onChangeFilter,
}: {
  open: boolean;
  selectedViewMode: ViewMode;
  selectedFilter: FilterId;
  onClose: () => void;
  onChangeViewMode: (mode: ViewMode) => void;
  onChangeFilter: (filter: FilterId) => void;
}) {
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={COPY.filtersTitle}
      subtitle={COPY.filtersSubtitle}
    >
      <div className="space-y-4">
        <HistoryPremiumCard className="bg-cream/35 p-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/55">
              Vista
            </p>
            <p className="text-xs text-charcoal/55">{COPY.currentSelection}</p>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {VIEW_MODES.map((mode) => {
              const active = mode.id === selectedViewMode;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => onChangeViewMode(mode.id)}
                  aria-pressed={active}
                  className={`inline-flex min-h-11 items-center justify-center rounded-full border px-4 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? "border-olive bg-olive text-ivory"
                      : "border-olive/15 bg-ivory text-olive/70"
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          <p className="mt-2 text-[11px] text-charcoal/55">
            {selectedViewMode === "global" ? COPY.viewGlobalHint : COPY.viewStyleHint}
          </p>
        </HistoryPremiumCard>

        <HistoryPremiumCard className="bg-cream/35 p-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/55">
              Estado
            </p>
            <p className="text-xs text-charcoal/55">{COPY.currentSelection}</p>
          </div>

          <div className="mt-3 space-y-2">
            {FILTERS.map((filter) => {
              const active = filter.id === selectedFilter;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => onChangeFilter(filter.id)}
                  aria-pressed={active}
                  className={`flex min-h-11 w-full items-center justify-between rounded-full border px-4 text-left text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? "border-olive bg-olive text-ivory"
                      : "border-olive/15 bg-ivory text-olive/70"
                  }`}
                >
                  <span>{filter.label}</span>
                  {active ? <span className="text-[10px]">Activo</span> : null}
                </button>
              );
            })}
          </div>
        </HistoryPremiumCard>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-olive/10 bg-olive px-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-olive/90"
        >
          {COPY.filtersDone}
        </button>
      </div>
    </BottomSheet>
  );
}

function SessionRow({
  session,
  expanded,
  onToggle,
  showStyleTag,
}: {
  session: SessionRecord;
  expanded: boolean;
  onToggle: () => void;
  showStyleTag: boolean;
}) {
  const absent = session.status === "absent";
  const detailId = `session-detail-${session.id}`;

  return (
    <div className="border-t border-olive/10 first:border-t-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={detailId}
        className="flex w-full items-start justify-between gap-3 py-3 text-left transition active:scale-[0.995] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive/30"
      >
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/55">
            {session.date}
          </p>

          <p
            className="mt-1 font-serif text-base italic leading-snug text-olive"
            style={CLAMP_2_LINES}
          >
            {session.classTitle}
          </p>

          <p className="mt-1 text-[11px] leading-relaxed text-charcoal/70" style={CLAMP_2_LINES}>
            {session.focus}
          </p>

          {showStyleTag ? (
            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-charcoal/45">
              {getStyleLabel(session.classTitle)}
            </p>
          ) : null}
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          <span
            className={`inline-flex min-h-7 items-center rounded-full px-3 text-[11px] font-semibold uppercase tracking-[0.18em] ${
              absent ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
            }`}
          >
            {absent ? COPY.absentLabel : COPY.presentLabel}
          </span>

          <span className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-olive/10 bg-ivory text-olive/65">
            {expanded ? (
              <ChevronDown className="size-4" strokeWidth={2} />
            ) : (
              <ChevronRight className="size-4" strokeWidth={2} />
            )}
          </span>
        </div>
      </button>

      <div
        id={detailId}
        className={`grid overflow-hidden transition-all duration-200 ease-out ${
          expanded ? "grid-rows-[1fr] pb-3 opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0">
          <div className="rounded-[1rem] bg-ivory/70 p-3 ring-1 ring-olive/10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
                {absent ? COPY.detailHintAbsent : COPY.detailHintPresent}
              </p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
                {absent ? COPY.absentLabel : COPY.presentLabel}
              </p>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
              {absent ? COPY.absentDetailBody : COPY.presentDetailBody}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HistoryGroupSection({
  section,
  expanded,
  onToggle,
  showStyleTag,
  expandedSessionId,
  onToggleSession,
}: {
  section: {
    key: string;
    label: string;
    items: SessionRecord[];
    pct: number;
    sessions: number;
    sourceLabel: string;
  };
  expanded: boolean;
  onToggle: () => void;
  showStyleTag: boolean;
  expandedSessionId: string | null;
  onToggleSession: (sessionId: string) => void;
}) {
  const previewItems = expanded ? section.items : section.items.slice(0, PREVIEW_LIMIT);
  const hiddenCount = Math.max(0, section.items.length - previewItems.length);

  return (
    <HistoryPremiumCard className="overflow-hidden bg-cream/30 p-0">
      <div className="px-3 pt-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h4 className="font-serif text-lg italic text-olive">{section.label}</h4>
            <p className="mt-0.5 text-[11px] text-charcoal/55">{section.sourceLabel}</p>
          </div>

          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
              {section.pct}% · {section.sessions} {COPY.monthSessionsSuffix}
            </p>
          </div>
        </div>
      </div>

      <div className="px-3">
        {previewItems.map((session) => (
          <SessionRow
            key={session.id}
            session={session}
            expanded={expandedSessionId === session.id}
            onToggle={() => onToggleSession(session.id)}
            showStyleTag={showStyleTag}
          />
        ))}
      </div>

      <div className="px-3 pb-3">
        {section.items.length > PREVIEW_LIMIT ? (
          <button
            type="button"
            onClick={onToggle}
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-olive/10 bg-ivory px-4 text-xs font-semibold uppercase tracking-[0.18em] text-olive transition-colors hover:bg-olive/5"
          >
            {expanded
              ? COPY.sectionToggleLess
              : `Ver ${hiddenCount} ${hiddenCount === 1 ? "sesión" : COPY.monthSessionsSuffix} más`}
          </button>
        ) : null}
      </div>
    </HistoryPremiumCard>
  );
}

interface SessionSection {
  key: string;
  label: string;
  items: SessionRecord[];
  pct: number;
  sessions: number;
  sourceLabel: string;
}

function HistorialPanel() {
  const [filter, setFilter] = useState<FilterId>("todas");
  const [viewMode, setViewMode] = useState<ViewMode>("global");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(null);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const merged = useMemo<SessionRecord[]>(() => {
    return sessionHistory.map((session) => {
      const match = attendanceLog.find(
        (entry) => entry.classTitle === session.classTitle && session.date.startsWith(entry.date),
      );

      return {
        ...session,
        status: (match?.status ?? "present") as SessionStatus,
      };
    });
  }, []);

  const presentCount = useMemo(
    () => merged.filter((item) => item.status === "present").length,
    [merged],
  );

  const totalSessions = merged.length;
  const globalPct = totalSessions > 0 ? Math.round((presentCount / totalSessions) * 100) : 0;

  const previousPeriodPct = historyByMonth?.[1]?.pct ?? null;
  const currentMonthPct = historyByMonth?.[0]?.pct ?? null;
  const currentMonthSessions = historyByMonth?.[0]?.sessions ?? null;
  const currentMonthLabel = historyByMonth?.[0]?.month ?? COPY.fallbackMonth;
  const previousMonthLabel = historyByMonth?.[1]?.month ?? "Periodo anterior";

  const monthPctNormalized =
    currentMonthPct === null ? null : currentMonthPct <= 1 ? currentMonthPct * 100 : currentMonthPct;
  const previousPctNormalized =
    previousPeriodPct === null
      ? null
      : previousPeriodPct <= 1
        ? previousPeriodPct * 100
        : previousPeriodPct;

  const monthlyDelta =
    monthPctNormalized !== null && previousPctNormalized !== null
      ? Math.round(monthPctNormalized - previousPctNormalized)
      : null;

  const visible = useMemo(() => {
    return merged.filter((item) => {
      if (filter === "asistidas") return item.status === "present";
      if (filter === "ausencias") return item.status === "absent";
      return true;
    });
  }, [merged, filter]);

  const sections = useMemo<SessionSection[]>(() => {
    const groups = new Map<string, SessionRecord[]>();

    for (const session of visible) {
      const key =
        viewMode === "global" ? getMonthLabel(session.date) : getStyleLabel(session.classTitle);

      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(session);
    }

    return Array.from(groups.entries()).map(([key, items]) => {
      const present = items.filter((item) => item.status === "present").length;
      const pct = items.length > 0 ? Math.round((present / items.length) * 100) : 0;

      return {
        key,
        label: key,
        items,
        pct,
        sessions: items.length,
        sourceLabel: viewMode === "global" ? COPY.groupByMonthHint : COPY.groupByStyleHint,
      };
    });
  }, [visible, viewMode]);

  useEffect(() => {
    setExpandedSessionId(null);
    setExpandedSections({});
  }, [filter, viewMode]);

  const activeViewLabel = getCompactViewLabel(viewMode);
  const activeFilterLabel = getCompactFilterLabel(filter);

  return (
    <>
      <div className="space-y-4">
        <HistoryPremiumCard className="space-y-4 bg-gradient-to-br from-ivory to-cream/40">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
                Tu constancia
              </p>
              <p className="mt-1 font-serif text-3xl italic leading-none text-olive">
                {globalPct}%
              </p>
              <p className="mt-1 text-sm text-charcoal/70">{COPY.scopeGlobal}</p>
              <p className="mt-0.5 text-sm text-charcoal/60">
                {presentCount} de {totalSessions} sesiones
              </p>
            </div>

            <div className="shrink-0 rounded-full bg-green-100 px-4 py-2 text-right">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-green-700">
                Promedio · 77%
              </p>
              <p className="text-[10px] text-green-700/80">Promedio general</p>
            </div>
          </div>

          <div className="rounded-[1.25rem] bg-cream/35 p-3 ring-1 ring-olive/10">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-charcoal/55">
                  {COPY.monthlySummaryLabel}
                </p>
                <p className="mt-1 text-sm text-charcoal/70">
                  {COPY.scopeMonth} · {currentMonthLabel}
                </p>
              </div>

              <div className="text-right">
                <p className="font-serif text-2xl italic text-olive">
                  {formatPct(monthPctNormalized)}
                </p>
                <p className="text-xs text-charcoal/65">
                  {currentMonthSessions ?? "—"} {COPY.monthSessionsSuffix}
                </p>
              </div>
            </div>

            {monthlyDelta !== null ? (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-full bg-olive/6 px-3 py-2">
                <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal/60">
                  {COPY.monthlyDeltaLabel}
                </p>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                    monthlyDelta >= 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}
                >
                  {monthlyDelta >= 0 ? "+" : ""}
                  {monthlyDelta} pts
                </span>
              </div>
            ) : null}

            {previousPeriodPct !== null ? (
              <p className="mt-2 text-[10px] text-charcoal/55">
                Comparado con {previousMonthLabel}: {formatPct(previousPctNormalized)}
              </p>
            ) : null}
          </div>
        </HistoryPremiumCard>

        <div className="pt-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-charcoal/55">
                {COPY.historyTitle}
              </p>
              <p className="mt-0.5 text-xs text-charcoal/55">
                {COPY.listScopePrefix} {visible.length} sesiones · {activeViewLabel} ·{" "}
                {activeFilterLabel}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-olive/10 bg-ivory px-4 text-xs font-semibold uppercase tracking-[0.18em] text-olive transition-colors hover:bg-olive/5"
            >
              <SlidersHorizontal className="size-4" strokeWidth={2} />
              Filtros
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {sections.length === 0 ? (
            <HistoryPremiumCard className="bg-cream/35">
              <div className="text-center">
                <p className="text-sm text-charcoal/70">
                  {filter === "ausencias" ? COPY.emptyAbsencesTitle : COPY.emptyFilter}
                </p>
                <p className="mt-1 text-sm text-charcoal/60">
                  {filter === "ausencias"
                    ? COPY.emptyAbsencesBody
                    : "Prueba con otro filtro para revisar más sesiones."}
                </p>

                <button
                  type="button"
                  onClick={() => setFilter("todas")}
                  className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full border border-olive/15 bg-ivory px-4 text-xs font-semibold uppercase tracking-[0.18em] text-olive transition-colors hover:bg-olive/5"
                >
                  {COPY.filtersAll}
                </button>
              </div>
            </HistoryPremiumCard>
          ) : (
            sections.map((section, index) => {
              const expanded = expandedSections[section.key] ?? section.items.length <= PREVIEW_LIMIT;

              return (
                <HistoryGroupSection
                  key={section.key}
                  section={section}
                  expanded={expanded}
                  onToggle={() => {
                    setExpandedSessionId(null);
                    setExpandedSections((current) => ({
                      ...current,
                      [section.key]: !expanded,
                    }));
                  }}
                  showStyleTag={viewMode === "global"}
                  expandedSessionId={expandedSessionId}
                  onToggleSession={(sessionId) =>
                    setExpandedSessionId((current) => (current === sessionId ? null : sessionId))
                  }
                />
              );
            })
          )}
        </div>
      </div>

      <HistoryFiltersSheet
        open={filtersOpen}
        selectedViewMode={viewMode}
        selectedFilter={filter}
        onClose={() => setFiltersOpen(false)}
        onChangeViewMode={setViewMode}
        onChangeFilter={setFilter}
      />
    </>
  );
}
 

// function MiniWeekCalendar({
//   selectedDate,
//   onSelect,
// }: {
//   selectedDate: string | null;
//   onSelect: (d: string | null) => void;
// }) {
//   const [weekOffset, setWeekOffset] = useState(0);
//   const [today, setToday] = useState<Date | null>(null);

//   useEffect(() => {
//     setToday(new Date());
//   }, []);

//   const labels = ["L", "M", "X", "J", "V", "S", "D"];
//   const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
//   const sessionDates = useMemo(() => new Set(upcomingSessions.map((s) => s.date)), []);

//   const days = useMemo(() => {
//     if (!today) return [];
//     const monday = new Date(today);
//     const offset = (today.getDay() + 6) % 7;
//     monday.setDate(today.getDate() - offset + weekOffset * 7);

//     return Array.from({ length: 7 }, (_, i) => {
//       const d = new Date(monday);
//       d.setDate(monday.getDate() + i);
//       const dateStr = `${String(d.getDate()).padStart(2, "0")} ${months[d.getMonth()]}`;

//       return {
//         label: labels[i],
//         num: d.getDate(),
//         dateStr,
//         hasClass: sessionDates.has(dateStr),
//         isToday: d.toDateString() === today.toDateString(),
//       };
//     });
//   }, [today, weekOffset, sessionDates]);

//   return (
//     <div className="rounded-2xl bg-cream/30 px-2 py-2 ring-1 ring-olive/8">
//       <div className="flex items-center gap-1">
//         <button
//           type="button"
//           onClick={() => setWeekOffset((o) => o - 1)}
//           className="grid size-7 place-items-center rounded-full text-olive/60 transition-colors hover:bg-olive/5"
//           aria-label="Semana anterior"
//         >
//           <ChevronLeft className="size-3.5" strokeWidth={1.5} />
//         </button>

//         <div className="flex flex-1 items-center justify-between">
//           {days.map((d) => {
//             const selected = selectedDate === d.dateStr;

//             return (
//               <button
//                 key={d.dateStr}
//                 type="button"
//                 onClick={() => (d.hasClass ? onSelect(selected ? null : d.dateStr) : null)}
//                 className="flex flex-1 flex-col items-center"
//                 disabled={!d.hasClass && !d.isToday}
//                 aria-pressed={selected}
//                 aria-label={`${d.label} ${d.dateStr}`}
//               >
//                 <span className="text-[8px] font-semibold uppercase tracking-[0.1em] text-charcoal/45">
//                   {d.label}
//                 </span>

//                 <span
//                   className={`mt-0.5 grid size-7 place-items-center rounded-full text-[10px] font-medium transition-all ${
//                     d.isToday
//                       ? "bg-olive text-ivory"
//                       : selected
//                         ? "scale-105 bg-olive text-ivory ring-2 ring-gold/30"
//                         : d.hasClass
//                           ? "text-olive"
//                           : "text-charcoal/35"
//                   }`}
//                 >
//                   {d.num}
//                 </span>

//                 <span
//                   className={`mt-0.5 size-1 rounded-full ${
//                     d.hasClass ? "bg-gold" : "bg-transparent"
//                   }`}
//                 />
//               </button>
//             );
//           })}
//         </div>

//         <button
//           type="button"
//           onClick={() => setWeekOffset((o) => o + 1)}
//           className="grid size-7 place-items-center rounded-full text-olive/60 transition-colors hover:bg-olive/5"
//           aria-label="Semana siguiente"
//         >
//           <ChevronRight className="size-3.5" strokeWidth={1.5} />
//         </button>
//       </div>
//     </div>
//   );
// }

function PensumPanel() {
  return <PensumScreen />;
}

function getShortStageLabel(stageName: string) {
  const match = stageName.match(/\(([^)]+)\)/);
  return match?.[1] ?? stageName;
}
