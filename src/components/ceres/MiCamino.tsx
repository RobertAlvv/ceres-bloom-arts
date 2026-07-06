import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import {
  Check,
  ChevronDown,
  Circle,
  Lock,
  Music,
  Play,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { PremiumCard } from "@/components/ceres/Card";
import { Chip } from "@/components/ceres/Chip";
import {
  pensumPrograms,
  type RoadmapProgram,
  type RoadmapStage,
  type RoadmapClass,
  type RoadmapPractice,
  type RoadmapExam,
  gamificationProfile,
} from "@/lib/mock/data";
import { cn } from "@/lib/utils";
import { StreakHeader } from "./StreakBadge";

interface MiCaminoProps {
  className?: string;
}

export function MiCamino({ className }: MiCaminoProps) {
  const enrolled = pensumPrograms.filter((p) => p.enrolled);
  const { activeDiscipline, enrolledDisciplines, lastScrollPosition, lastDisciplineSelected } = gamificationProfile;

  const [programId, setProgramId] = useState(
    lastDisciplineSelected || activeDiscipline || enrolled[0]?.id || ""
  );
  const program = enrolled.find((p) => p.id === programId) ?? enrolled[0];

  const currentStageRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to current stage on mount
  useEffect(() => {
    if (currentStageRef.current) {
      const scrollPosition = lastScrollPosition ?? currentStageRef.current.offsetTop - 100;
      window.scrollTo({ top: scrollPosition, behavior: "smooth" });
    }
  }, [lastScrollPosition]);

  if (!program) {
    return (
      <div className={cn("rounded-2xl bg-cream/30 p-6 text-center", className)}>
        <p className="text-sm text-charcoal/60">No hay programas activos.</p>
      </div>
    );
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header with discipline selector and streaks */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
            {program.name}
          </p>
          <h2 className="font-serif text-2xl italic text-olive">Tu Camino</h2>
          <p className="mt-1 text-xs text-charcoal/60">{program.tagline}</p>
        </div>
        <StreakHeader />
      </div>

      {/* Multi-discipline indicator */}
      {enrolledDisciplines > 1 && (
        <div className="rounded-xl bg-gold/10 px-4 py-2 text-center">
          <p className="text-xs text-olive">
            Tienes <span className="font-semibold">{enrolledDisciplines} disciplinas activas</span>
          </p>
        </div>
      )}

      {/* Discipline selector */}
      {enrolled.length > 1 && (
        <div className="-mx-1 flex gap-2 overflow-x-auto pb-1">
          {enrolled.map((p) => {
            const active = p.id === program.id;
            return (
              <button
                key={p.id}
                onClick={() => setProgramId(p.id)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors",
                  active
                    ? "border-olive bg-olive text-ivory"
                    : "border-olive/15 bg-ivory text-olive/70"
                )}
              >
                {p.name}
              </button>
            );
          })}
        </div>
      )}

      {/* Global progress */}
      <PremiumCard className="bg-gradient-to-br from-ivory to-cream/40">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
            Progreso global
          </p>
          <span className="font-serif text-lg italic text-olive">
            {Math.round(program.globalProgress * 100)}%
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-cream">
          <div
            className="h-full rounded-full bg-gradient-to-r from-olive to-gold transition-all"
            style={{ width: `${program.globalProgress * 100}%` }}
          />
        </div>
        {program.nextClass && (
          <p className="mt-3 text-xs text-charcoal/65">
            Proxima clase: <span className="font-medium text-olive">{program.nextClass}</span>
          </p>
        )}
      </PremiumCard>

      {/* Roadmap vertical */}
      <div className="relative">
        {/* Connecting line */}
        <div className="pointer-events-none absolute bottom-2 left-[15px] top-2 w-px bg-gradient-to-b from-olive/30 via-gold/30 to-olive/10" />

        <div className="space-y-4">
          {program.stages.map((stage, index) => (
            <StageCard
              key={stage.id}
              stage={stage}
              ref={stage.state === "current" ? currentStageRef : undefined}
              isLast={index === program.stages.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

interface StageCardProps {
  stage: RoadmapStage;
  isLast?: boolean;
}

const StageCard = ({ ref, stage, isLast }: StageCardProps & { ref?: React.RefObject<HTMLDivElement | null> }) => {
  const [open, setOpen] = useState(stage.state === "current");

  const dot =
    stage.state === "completed" ? (
      <span className="grid size-8 place-items-center rounded-full bg-olive text-ivory ring-4 ring-ivory">
        <Check className="size-4" strokeWidth={3} />
      </span>
    ) : stage.state === "current" ? (
      <span className="grid size-8 place-items-center rounded-full bg-gold text-olive ring-4 ring-ivory">
        <span className="font-serif text-sm italic">{stage.index}</span>
      </span>
    ) : (
      <span className="grid size-8 place-items-center rounded-full bg-cream text-charcoal/45 ring-4 ring-ivory ring-1 ring-olive/15">
        <span className="font-serif text-sm italic text-charcoal/35">{stage.index}</span>
      </span>
    );

  const cardTone =
    stage.state === "current"
      ? "bg-ivory ring-2 ring-gold/50 shadow-elevated"
      : stage.state === "completed"
        ? "bg-cream/40"
        : "bg-ivory/60 opacity-85";

  return (
    <div ref={ref} className="relative flex gap-4">
      <div className="relative z-10 pt-3">{dot}</div>
      <div className="min-w-0 flex-1">
        <button
          onClick={() => setOpen((v) => !v)}
          className={cn("w-full rounded-[1.5rem] p-4 text-left transition-all", cardTone)}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-gold">
                Nivel {stage.index} · {stage.duration}
              </p>
              <h4 className={cn(
                "mt-1 font-serif text-lg italic leading-tight",
                stage.state === "future" ? "text-charcoal/55" : "text-olive"
              )}>
                {stage.name}
              </h4>
              <p className="mt-0.5 text-xs text-charcoal/60">{stage.subtitle}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {stage.state === "current" && (
                <span className="font-serif text-sm italic text-olive">
                  {Math.round(stage.progress * 100)}%
                </span>
              )}
              <ChevronDown
                className={cn(
                  "size-4 text-olive/60 transition-transform",
                  open ? "rotate-180" : ""
                )}
                strokeWidth={1.5}
              />
            </div>
          </div>

          {stage.state === "current" && (
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-cream">
              <div
                className="h-full rounded-full bg-gradient-to-r from-olive to-gold"
                style={{ width: `${stage.progress * 100}%` }}
              />
            </div>
          )}
        </button>

        {open && (
          <div className="mt-2 rounded-[1.25rem] bg-ivory/80 p-4 ring-1 ring-olive/8">
            {stage.state === "completed" && stage.summary ? (
              <p className="mb-3 text-xs italic leading-relaxed text-charcoal/70">
                {stage.summary}
              </p>
            ) : (
              <p className="mb-3 text-[11px] uppercase tracking-[0.18em] text-charcoal/55">
                {stage.content}
              </p>
            )}

            {/* CLASES como unidad visual principal */}
            <div className="space-y-3">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                Clases
              </p>
              {stage.classes.map((cls) => (
                <ClassRow
                  key={cls.id}
                  classItem={cls}
                  stageState={stage.state}
                />
              ))}
            </div>

            {/* Examen si existe */}
            {stage.exam && (
              <div className="mt-4 pt-3 border-t border-olive/10">
                <ExamCard exam={stage.exam} stageState={stage.state} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

function ClassRow({
  classItem,
  stageState,
}: {
  classItem: RoadmapClass;
  stageState: RoadmapStage["state"];
}) {
  const [practicesOpen, setPracticesOpen] = useState(false);

  const statusIcon = (() => {
    switch (classItem.status) {
      case "done":
        return (
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-olive text-ivory">
            <Check className="size-3" strokeWidth={3} />
          </span>
        );
      case "in-progress":
        return (
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-gold/30 text-gold">
            <Circle className="size-2.5" strokeWidth={2.5} />
          </span>
        );
      case "upcoming":
        return (
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-cream text-charcoal/40 ring-1 ring-olive/15">
            <Circle className="size-2" strokeWidth={2} />
          </span>
        );
      case "locked":
      default:
        return (
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-cream/50 text-charcoal/30">
            <Lock className="size-2.5" strokeWidth={2} />
          </span>
        );
    }
  })();

  const textTone =
    classItem.status === "done"
      ? "text-olive"
      : classItem.status === "in-progress"
        ? "text-charcoal/80"
        : classItem.status === "upcoming"
          ? "text-charcoal/65"
          : "text-charcoal/40";

  const hasPractices = classItem.practices.length > 0 && classItem.practices.some(p => p.status !== "not-applicable");

  return (
    <div className="rounded-xl bg-cream/30 p-3">
      <div className="flex items-start gap-3">
        <div className="pt-0.5">{statusIcon}</div>
        <div className="min-w-0 flex-1">
          <p className={cn("text-sm font-medium leading-snug", textTone)}>
            {classItem.title}
          </p>
          {classItem.status === "done" && classItem.attendedAt && (
            <p className="mt-0.5 text-[10px] text-charcoal/45">
              Completada el {classItem.attendedAt}
            </p>
          )}
          {classItem.status === "in-progress" && (
            <p className="mt-1 text-[10px] text-gold font-medium">
              Clase actual
            </p>
          )}

          {/* Practicas asociadas */}
          {hasPractices && stageState === "current" && classItem.status !== "locked" && (
            <div className="mt-2">
              <button
                onClick={() => setPracticesOpen((v) => !v)}
                className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.15em] text-olive/70"
              >
                <Music className="size-3" />
                {classItem.practices.filter(p => p.status === "completed").length} de {classItem.practices.filter(p => p.status !== "not-applicable").length} practicas
                <ChevronDown
                  className={cn("size-3 transition-transform", practicesOpen ? "rotate-180" : "")}
                />
              </button>
              {practicesOpen && (
                <div className="mt-2 space-y-1.5">
                  {classItem.practices
                    .filter(p => p.status !== "not-applicable")
                    .map((practice) => (
                      <PracticeRow key={practice.id} practice={practice} />
                    ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PracticeRow({ practice }: { practice: RoadmapPractice }) {
  const isCompleted = practice.status === "completed";

  const kindIcon = practice.kind === "video"
    ? <Play className="size-3" />
    : practice.kind === "exercise"
      ? <Sparkles className="size-3" />
      : null;

  return (
    <div className={cn(
      "flex items-center gap-2 rounded-lg p-2 text-[11px]",
      isCompleted ? "bg-olive/5 text-olive/70" : "bg-gold/10 text-olive"
    )}>
      <span className={cn(
        "grid size-4 place-items-center rounded-full",
        isCompleted ? "bg-olive/20" : "bg-gold/20"
      )}>
        {isCompleted ? <Check className="size-2.5" /> : kindIcon}
      </span>
      <span className="flex-1 truncate">{practice.title}</span>
      {practice.duration && (
        <span className="text-[9px] text-charcoal/40">{practice.duration}</span>
      )}
    </div>
  );
}

function ExamCard({
  exam,
  stageState,
}: {
  exam: RoadmapExam;
  stageState: RoadmapStage["state"];
}) {
  const statusTone =
    exam.status === "passed"
      ? "bg-olive/10 border-olive/20"
      : exam.status === "available"
        ? "bg-gold/15 border-gold/30"
        : "bg-cream/30 border-olive/10";

  const statusLabel =
    exam.status === "passed"
      ? "Examen aprobado"
      : exam.status === "available"
        ? "Examen disponible"
        : exam.status === "failed"
          ? "Examen pendiente"
          : "Examen bloqueado";

  return (
    <div className={cn("rounded-xl border p-3", statusTone)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {exam.status === "passed" ? (
            <Check className="size-4 text-olive" strokeWidth={2.5} />
          ) : exam.status === "available" ? (
            <Sparkles className="size-4 text-gold" strokeWidth={2} />
          ) : (
            <Lock className="size-4 text-charcoal/40" />
          )}
          <span className={cn(
            "text-sm font-medium",
            exam.status === "passed"
              ? "text-olive"
              : exam.status === "available"
                ? "text-olive"
                : "text-charcoal/50"
          )}>
            {exam.title}
          </span>
        </div>
        <Chip
          tone={exam.status === "passed" ? "olive" : exam.status === "available" ? "gold" : "ivory"}
        >
          {statusLabel}
        </Chip>
      </div>
      {exam.status === "passed" && exam.passedAt && (
        <p className="mt-1.5 text-[10px] text-charcoal/45">
          Aprobado el {exam.passedAt}
        </p>
      )}
      {exam.status === "available" && stageState === "current" && (
        <Link
          to="/clases"
          search={{ tab: "pensum" }}
          className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive underline-offset-4 hover:underline"
        >
          Agendar examen
          <ChevronRight className="size-3" />
        </Link>
      )}
    </div>
  );
}
