import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  CreditCard,
  Image as ImageIcon,
  Music2,
} from "lucide-react";

import { AvatarBadge } from "@/components/ceres/Avatar";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { Countdown } from "@/components/ceres/Countdown";
import {
  classes,
  getNextClassAt,
  pensumPrograms,
  gamificationProfile,
  user,
} from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/home")({
  head: () => ({
    meta: [
      { title: "Inicio — CERES Arts Company" },
      { name: "description", content: "Tu compañero diario del estudio." },
    ],
  }),
  component: HomeScreen,
});

function HomeScreen() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const nextClass = classes[0] ?? {
    id: "next-class",
    title: "Próxima clase",
    studio: "—",
    teacher: "—",
  };

  const nextAt = getNextClassAt();

  const activeProgram =
    pensumPrograms.find((program) => program.id === gamificationProfile.activeDiscipline) ??
    pensumPrograms[0];

  const currentStageIndex =
    activeProgram?.stages.findIndex((stage) => stage.state === "current") ?? -1;

  const currentStage =
    currentStageIndex >= 0 ? activeProgram?.stages[currentStageIndex] : undefined;

  const previousStage =
    currentStageIndex > 0 ? activeProgram?.stages[currentStageIndex - 1] : undefined;

  const nextStage =
    currentStageIndex >= 0 &&
    currentStageIndex < (activeProgram?.stages.length ?? 0) - 1
      ? activeProgram?.stages[currentStageIndex + 1]
      : undefined;

  const stageProgress = useMemo(() => {
    const raw = Number(currentStage?.progress ?? 0);
    return raw <= 1 ? Math.round(raw * 100) : Math.round(raw);
  }, [currentStage?.progress]);

  const totalClasses = currentStage?.classes?.length ?? 0;
  const classesCompleted = Math.min(
    totalClasses,
    Math.round((stageProgress / 100) * totalClasses),
  );
  const classesLeft = Math.max(0, totalClasses - classesCompleted);

  const statusLabel = currentStage
    ? stageProgress >= 100
      ? "Lista para avanzar"
      : "Etapa activa"
    : "Tu camino actual";

  const currentNodeLabel =
    currentStage?.classes?.[classesCompleted]?.title ?? "Siguiente hito";

  return (
    <>
      <header className="px-4 pb-4 pt-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="font-serif text-3xl italic leading-tight text-olive">
              Hoy se baila, {user.name}
            </h1>
          </div>

          <AvatarBadge size={48} />
        </div>

        <div className="mt-2 flex justify-end gap-2">
          <MetricPill
            icon={<CalendarDays className="size-3" />}
            value={12}
            label="días"
            tone="warm"
          />
          <MetricPill
            icon={<Music2 className="size-3" />}
            value={5}
            label="prácticas"
            tone="cool"
          />
        </div>
      </header>

      <main className="space-y-4 px-4 pb-6">
        <section>
          <Link
            to="/clases/$id"
            params={{ id: nextClass.id }}
            className="block transition-transform active:scale-[0.99]"
          >
            <SessionHeroCard
              eyebrow="TU PRÓXIMA SESIÓN"
              title={nextClass.title}
              subtitle={`${nextClass.studio} · ${nextClass.teacher}`}
              timeLabel={
                mounted
                  ? nextAt.toLocaleTimeString("es-ES", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "—"
              }
              countdownLabel={mounted ? <Countdown to={nextAt} /> : "—"}
              statusLabel="Abierta"
              secondaryMeta="Ventana abierta · cierra en 15min"
              actionLabel="Confirmar asistencia"
            />
          </Link>
        </section>

        <section>
          <Link
            to="/clases"
            search={{ tab: "pensum" }}
            className="block transition-transform active:scale-[0.99]"
          >
            <PathSummaryCard
              discipline={activeProgram?.name ?? "Salsa Cubana"}
              previousStage={previousStage?.name}
              currentStage={currentStage?.name ?? "Etapa actual"}
              currentStageContent={currentStage?.content}
              nextStage={nextStage?.name}
              statusLabel={statusLabel}
              currentNodeLabel={currentNodeLabel}
              progress={stageProgress}
              completedClasses={classesCompleted}
              totalClasses={totalClasses}
              classesLeft={classesLeft}
              disciplinesActive={gamificationProfile.enrolledDisciplines}
            />
          </Link>
        </section>

        <section className="pt-1">
          <SectionHeader eyebrow="Acceso rápido" />
          <div className="mt-4 grid grid-cols-2 gap-3">
            <QuickActionButton
              icon={<ImageIcon className="size-5" strokeWidth={1.5} />}
              label="Galería"
              hint="Ver material"
            />
            <QuickActionLink
              to="/pagos"
              icon={<CreditCard className="size-5" strokeWidth={1.5} />}
              label="Pagos"
              hint="Estado y mensualidad"
            />
          </div>
        </section>
      </main>
    </>
  );
}

function MetricPill({
  icon,
  value,
  label,
  tone = "warm",
}: {
  icon: ReactNode;
  value: string | number;
  label: string;
  tone?: "warm" | "cool";
}) {
  const styles =
    tone === "warm"
      ? {
          wrapper: "bg-[#F6F0E4] border-[#E6D4A7] text-[#8B6B2F]",
          icon: "bg-[#EEDDB5]",
        }
      : {
          wrapper: "bg-[#EDF4EF] border-[#CFE0D5] text-[#4E6B58]",
          icon: "bg-[#DCE9E1]",
        };

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1.5 ${styles.wrapper}`}
    >
      <div className={`flex size-5 items-center justify-center rounded-full ${styles.icon}`}>
        {icon}
      </div>

      <span className="text-sm font-semibold leading-none">{value}</span>

      <span className="text-[11px] font-medium opacity-75">{label}</span>
    </div>
  );
}

function SessionHeroCard({
  eyebrow,
  title,
  subtitle,
  timeLabel,
  countdownLabel,
  statusLabel,
  secondaryMeta,
  actionLabel,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  timeLabel: string;
  countdownLabel: ReactNode;
  statusLabel: string;
  secondaryMeta?: string;
  actionLabel: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-olive to-olive-deep px-5 pb-5 pt-6 text-ivory shadow-elevated">
      <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full border border-gold/15" />
      <div className="pointer-events-none absolute -left-20 -bottom-24 size-56 rounded-full border border-gold/8" />

      <div className="relative">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="rounded-full bg-[#49533a] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
            {eyebrow}
          </div>

          <span className="text-sm font-semibold text-ivory/85">{timeLabel}</span>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-serif text-4xl leading-none tracking-tight text-ivory">
            {title}
          </h2>
          <p className="text-sm text-ivory/75">{subtitle}</p>
        </div>

        <div className="mt-5 flex items-center justify-between border-b border-white/12 pb-4">
          <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/55">
            Empieza
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold text-[#4cc389]">
            <span suppressHydrationWarning>{countdownLabel}</span>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#3f5c46] bg-[#31402f] px-4 py-2 text-xs font-medium text-ivory/85">
            <span className="size-2 rounded-full bg-[#4cc389]" />
            {secondaryMeta ?? statusLabel}
          </div>

          <div className="inline-flex w-full items-center justify-center rounded-2xl bg-gold py-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-olive">
            {actionLabel}
          </div>
        </div>
      </div>
    </div>
  );
}

function PathSummaryCard({
  discipline,
  previousStage,
  currentStage,
  currentStageContent,
  nextStage,
  statusLabel,
  currentNodeLabel,
  progress,
  completedClasses,
  totalClasses,
  classesLeft,
  disciplinesActive,
}: {
  discipline: string;
  previousStage?: string;
  currentStage: string;
  currentStageContent?: string;
  nextStage?: string;
  statusLabel: string;
  currentNodeLabel: string;
  progress: number;
  completedClasses: number;
  totalClasses: number;
  classesLeft: number;
  disciplinesActive: number;
}) {
  return (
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

      <div className="space-y-3">
        {previousStage ? (
          <PathRow state="completed" title={previousStage} subtitle="Completada" />
        ) : null}

        <PathRow
          state="current"
          title={currentStage}
          subtitle="Estás aquí"
          body={`Llevas ${completedClasses} de ${totalClasses} clases completadas.`}
        />

        {nextStage ? (
          <PathRow state="future" title={nextStage} subtitle="Siguiente etapa" />
        ) : null}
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
          {disciplinesActive > 1
            ? `${disciplinesActive} disciplinas activas`
            : "Disciplina activa"}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-olive/10 pt-3">
        <p className="text-sm text-charcoal/60">
          <span className="font-medium text-olive">{currentNodeLabel}</span>
          {classesLeft > 0 ? ` · ${classesLeft} clases por completar` : ""}
        </p>

        <span className="inline-flex items-center gap-1 text-sm font-medium text-olive">
          Ver tu camino
          <ChevronRight className="size-3.5" />
        </span>
      </div>
    </div>
  );
}

function PathRow({
  state,
  title,
  subtitle,
  body,
}: {
  state: "completed" | "current" | "future";
  title: string;
  subtitle: string;
  body?: string;
}) {
  const indicatorClass =
    state === "completed"
      ? "size-5 bg-olive text-ivory"
      : state === "current"
        ? "size-7 bg-gold text-olive ring-4 ring-gold/15"
        : "size-5 border border-dashed border-[#d7cdbd] bg-[#f7f1e6] text-[#b8aa93]";

  return (
    <div className={state === "future" ? "opacity-80" : ""}>
      <div className="flex items-start gap-3">
        <div className={["mt-1 grid shrink-0 place-items-center rounded-full", indicatorClass].join(" ")}>
          {state === "completed" ? (
            <Check className="size-2.5" strokeWidth={3} />
          ) : state === "current" ? (
            <span className="size-2.5 rounded-full bg-olive" />
          ) : (
            <span className="size-1.5 rounded-full bg-current/50" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/45">
            {subtitle}
          </p>

          <h4
            className={[
              "mt-1 font-medium",
              state === "future" ? "text-charcoal/50" : "text-olive",
            ].join(" ")}
          >
            {title}
          </h4>

          {body ? <p className="mt-1 text-sm leading-6 text-charcoal/60">{body}</p> : null}
        </div>
      </div>
    </div>
  );
}

function QuickActionButton({
  icon,
  label,
  hint,
}: {
  icon: ReactNode;
  label: string;
  hint: string;
}) {
  return (
    <button
      type="button"
      className="flex min-h-28 flex-col justify-between rounded-[1.5rem] border border-black/5 bg-cream/60 p-4 text-left transition-transform active:scale-[0.98]"
    >
      <div className="flex size-12 items-center justify-center rounded-2xl bg-white/70 text-olive ring-1 ring-olive/8">
        {icon}
      </div>
      <div className="space-y-1">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/80">
          {label}
        </span>
        <p className="text-xs text-charcoal/50">{hint}</p>
      </div>
    </button>
  );
}

function QuickActionLink({
  to,
  search,
  icon,
  label,
  hint,
}: {
  to: string;
  search?: Record<string, string>;
  icon: ReactNode;
  label: string;
  hint: string;
}) {
  return (
    <Link
      to={to}
      search={search as never}
      className="flex min-h-28 flex-col justify-between rounded-[1.5rem] border border-black/5 bg-cream/60 p-4 text-left transition-transform active:scale-[0.98]"
    >
      <div className="flex size-12 items-center justify-center rounded-2xl bg-white/70 text-olive ring-1 ring-olive/8">
        {icon}
      </div>
      <div className="space-y-1">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/80">
          {label}
        </span>
        <p className="text-xs text-charcoal/50">{hint}</p>
      </div>
    </Link>
  );
}