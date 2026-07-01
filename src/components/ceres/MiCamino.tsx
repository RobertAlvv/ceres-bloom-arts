import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Lock,
  MapPin,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";

import { PremiumCard } from "@/components/ceres/Card";
import { Chip } from "@/components/ceres/Chip";
import { ScreenHeader } from "@/components/ceres/Shell";
import {
  classes,
  classJourney,
  gamificationProfile,
  pensumPrograms,
  type RoadmapProgram,
  type RoadmapStage,
} from "@/lib/mock/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_tabs/clases/")({
  head: () => ({
    meta: [
      { title: "Pensum — CERES Arts Company" },
      { name: "description", content: "Tu ruta curricular y progreso por niveles." },
    ],
  }),
  component: PensumScreen,
});

type TrackStageState = "completed" | "active" | "preview" | "locked";
type TrackNodeState = "completed" | "active" | "locked";
type NodePlacement = "left" | "center" | "right";
type TooltipSide = "left" | "center" | "right";
type TooltipVertical = "above" | "below";

type TrackNodeView = {
  id: string;
  stageId: string;
  stageIndex: number;
  stageName: string;
  stageState: TrackStageState;
  classId: string;
  classTitle: string;
  classDayLabel: string;
  teacherName: string;
  studioName: string;
  objectiveCurrent: string;
  attendanceState?: "confirmed" | "pending" | "absent";
  attendanceLabel?: string;
  ctaLabel: string;
  nodeState: TrackNodeState;
  placement: NodePlacement;
  sequenceIndex: number;
};

type TrackStageView = {
  id: string;
  index: number;
  name: string;
  subtitle: string;
  duration: string;
  content: string;
  summary?: string;
  state: TrackStageState;
  progress: number;
  align: "left" | "right";
  nextObjective?: string;
  bannerCopy: string;
  bannerHelper: string;
  nodes: TrackNodeView[];
};

type SelectedNode = {
  node: TrackNodeView;
  left: number;
  top: number;
  width: number;
  side: TooltipSide;
  vertical: TooltipVertical;
};

export function PensumScreen() {
  const enrolledPrograms = useMemo(
    () => pensumPrograms.filter((program) => program.enrolled),
    [],
  );

  const { activeDiscipline, enrolledDisciplines, lastDisciplineSelected } = gamificationProfile;

  const initialProgramId =
    lastDisciplineSelected || activeDiscipline || enrolledPrograms[0]?.id || "";

  const [programId, setProgramId] = useState(initialProgramId);
  const [activeStageId, setActiveStageId] = useState<string>("");
  const [selectedNode, setSelectedNode] = useState<SelectedNode | null>(null);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });

  const program = enrolledPrograms.find((p) => p.id === programId) ?? enrolledPrograms[0];

  useEffect(() => {
    const fallback = lastDisciplineSelected || activeDiscipline || enrolledPrograms[0]?.id || "";
    if (!programId && fallback) setProgramId(fallback);
  }, [activeDiscipline, enrolledPrograms, lastDisciplineSelected, programId]);

  useEffect(() => {
    if (!program) return;
    const currentStage = program.stages.find((stage) => stage.state === "current") ?? program.stages[0];
    setActiveStageId(currentStage?.id ?? "");
    setSelectedNode(null);
  }, [program]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateViewport = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    updateViewport();

    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const closeOnScroll = () => setSelectedNode(null);
    window.addEventListener("scroll", closeOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", closeOnScroll);
  }, []);

  const trackStages = useMemo(() => {
    if (!program) return [];
    return buildTrackStages(program);
  }, [program]);

  const activeStage =
    trackStages.find((stage) => stage.id === activeStageId) ??
    trackStages.find((stage) => stage.state === "active") ??
    trackStages[0];

  const activeStageIndex = Math.max(0, trackStages.findIndex((stage) => stage.id === activeStage?.id));
  const nextStage = trackStages[activeStageIndex + 1];

  if (!program) {
    return (
      <div className="px-6 py-10">
        <div className="rounded-[1.5rem] bg-cream/30 p-6 text-center ring-1 ring-olive/8">
          <p className="text-sm text-charcoal/60">No hay programas activos.</p>
        </div>
      </div>
    );
  }

  const globalProgress = Math.round((program.globalProgress ?? 0) * 100);

  return (
    <>
      <main className="space-y-4 px-6 pb-8 pt-1">
        <section className="space-y-2">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
            {program.name}
          </p>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="font-serif text-2xl italic leading-tight text-olive">
                Tu Camino
              </h2>
              <p className="mt-1 text-xs text-charcoal/60">
                El camino del bailarín social cubano
              </p>
            </div>
            <div className="rounded-full bg-olive/6 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive">
              {enrolledDisciplines > 1
                ? `Tienes ${enrolledDisciplines} disciplinas activas`
                : "Disciplina activa"}
            </div>
          </div>
        </section>

        {enrolledPrograms.length > 1 ? (
          <section>
            <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {enrolledPrograms.map((p) => {
                const active = p.id === program.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setProgramId(p.id)}
                    className={cn(
                      "shrink-0 rounded-full border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors",
                      active
                        ? "border-olive bg-olive text-ivory shadow-sm"
                        : "border-olive/15 bg-ivory text-olive/70",
                    )}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>
          </section>
        ) : null}

        <PensumGlobalProgressCard
          progress={globalProgress}
          nextClassLabel={program.nextClass ?? "Próxima clase por definir"}
          completedMilestones={trackStages.filter((stage) => stage.state === "completed").length}
          totalMilestones={trackStages.length}
        />

        <StageStickyHeader activeStage={activeStage} />

        <PensumPathTrack
          stages={trackStages}
          onActiveStageChange={setActiveStageId}
          onNodeSelect={(node, rect) => {
            if (typeof window === "undefined") return;
            setSelectedNode(buildTooltipPlacement(node, rect, viewport.width, viewport.height));
          }}
        />

        <MilestoneFooter activeStage={activeStage} nextStage={nextStage} />
      </main>

      {selectedNode ? (
        <TrackNodeTooltip
          selectedNode={selectedNode}
          onClose={() => setSelectedNode(null)}
        />
      ) : null}
    </>
  );
}

function buildTrackStages(program: RoadmapProgram): TrackStageView[] {
  const classLookup = new Map(classes.map((item) => [item.id, item] as const));
  const currentIndex = Math.max(0, program.stages.findIndex((stage) => stage.state === "current"));

  return program.stages.map((stage, index) => {
    const state: TrackStageState =
      stage.state === "completed"
        ? "completed"
        : index === currentIndex
          ? "active"
          : index === currentIndex + 1
            ? "preview"
            : "locked";

    const progress = normalizeProgress(stage.progress);
    const align = index % 2 === 0 ? "left" : "right";
    const completedCount = stage.classes.filter((cls) => cls.status === "done").length;
    const totalCount = Math.max(1, stage.classes.length);

    const nodes: TrackNodeView[] = stage.classes.map((cls, clsIndex) => {
      const meta = classLookup.get(cls.id) ?? classLookup.get(cls.title);
      const journey = classJourney[cls.id];
      const nodeState: TrackNodeState =
        cls.status === "done" ? "completed" : cls.status === "in-progress" ? "active" : "locked";

      const startSide = align;
      const placement = buildNodePlacement(startSide, clsIndex);
      const isToday = meta?.nextSession?.toLowerCase().startsWith("hoy") ?? false;
      const attendanceState =
        cls.status === "done"
          ? "confirmed"
          : cls.status === "in-progress"
            ? isToday
              ? "pending"
              : "confirmed"
            : cls.status === "locked"
              ? "absent"
              : undefined;

      return {
        id: cls.id,
        stageId: stage.id,
        stageIndex: stage.index,
        stageName: stage.name,
        stageState: state,
        classId: cls.id,
        classTitle: meta?.title ?? cls.title,
        classDayLabel: meta?.nextSession ?? meta?.schedule ?? stage.duration,
        teacherName: meta?.teacher ?? "Instructor por definir",
        studioName: meta?.studio ?? "Salón por definir",
        objectiveCurrent: journey?.nextObjective ?? stage.content,
        attendanceState,
        attendanceLabel:
          attendanceState === "confirmed"
            ? "Confirmada"
            : attendanceState === "pending"
              ? "Pendiente"
              : attendanceState === "absent"
                ? "No confirmada"
                : undefined,
        ctaLabel:
          nodeState === "active" && isToday
            ? "Confirmar asistencia"
            : nodeState === "completed"
              ? "Ver clase"
              : nodeState === "locked"
                ? "Bloqueado"
                : "Ver clase",
        nodeState,
        placement,
        sequenceIndex: clsIndex + 1,
      };
    });

    const bannerCopy =
      state === "completed"
        ? `${stage.classes.length} clases · desbloqueado · base técnica`
        : state === "active"
          ? `${completedCount} de ${totalCount} clases completadas`
          : state === "preview"
            ? "Se desbloquea al completar el nivel activo"
            : "Bloqueado hasta terminar la etapa previa";

    const bannerHelper =
      state === "completed"
        ? "Camino consolidado"
        : state === "active"
          ? stage.content
          : state === "preview"
            ? "Vista previa del siguiente tramo"
            : "Siguiente tramo protegido";

    return {
      id: stage.id,
      index: stage.index,
      name: stage.name,
      subtitle: stage.subtitle,
      duration: stage.duration,
      content: stage.content,
      summary: stage.summary,
      state,
      progress,
      align,
      nextObjective: stage.classes.find((cls) => cls.status === "in-progress")
        ? classJourney[stage.classes.find((cls) => cls.status === "in-progress")!.id]?.nextObjective
        : undefined,
      bannerCopy,
      bannerHelper,
      nodes,
    };
  });
}

function buildNodePlacement(start: NodePlacement, index: number): NodePlacement {
  const pattern =
    start === "left"
      ? (["left", "center", "right", "center"] as const)
      : (["right", "center", "left", "center"] as const);

  return pattern[index % pattern.length];
}

function normalizeProgress(progress?: number | null) {
  if (progress === null || progress === undefined || Number.isNaN(progress)) return 0;
  return Math.round(progress <= 1 ? progress * 100 : progress);
}

function PensumGlobalProgressCard({
  progress,
  nextClassLabel,
  completedMilestones,
  totalMilestones,
}: {
  progress: number;
  nextClassLabel: string;
  completedMilestones: number;
  totalMilestones: number;
}) {
  return (
    <PremiumCard className="space-y-4 bg-gradient-to-br from-ivory to-cream/40 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
            Progreso global
          </p>
          <p className="mt-1 text-xs text-charcoal/60">
            {completedMilestones} de {totalMilestones} hitos completados
          </p>
        </div>
        <span className="font-serif text-2xl italic leading-none text-olive">{progress}%</span>
      </div>

      <ProgressBar value={progress} tone="olive" />

      <p className="text-xs text-charcoal/65">
        Próxima clase: <span className="font-medium text-olive">{nextClassLabel}</span>
      </p>
    </PremiumCard>
  );
}

function StageStickyHeader({ activeStage }: { activeStage?: TrackStageView }) {
  if (!activeStage) return null;

  return (
    <div className="sticky top-2 z-20 -mx-6 px-6">
      <div className="rounded-[1.5rem] border border-olive/10 bg-ivory/90 px-4 py-3 shadow-[0_10px_30px_rgba(36,32,24,0.06)] backdrop-blur-md">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
              Ruta activa
            </p>
            <h3 className="mt-1 font-serif text-xl italic leading-tight text-olive">
              {activeStage.name}
            </h3>
            <p className="mt-0.5 text-xs text-charcoal/60">{activeStage.subtitle}</p>
          </div>

          <div className="shrink-0 text-right">
            <Chip tone={activeStage.state === "active" ? "gold" : activeStage.state === "completed" ? "olive" : "ivory"} fontSize="xs">
              {stageStateLabel(activeStage.state)}
            </Chip>
            <p className="mt-2 font-serif text-lg italic text-olive">{activeStage.progress}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PensumPathTrack({
  stages,
  onActiveStageChange,
  onNodeSelect,
}: {
  stages: TrackStageView[];
  onActiveStageChange: (stageId: string) => void;
  onNodeSelect: (node: TrackNodeView, rect: DOMRect) => void;
}) {
  const stageRefs = useRef<Map<string, HTMLDivElement | null>>(new Map());

  useEffect(() => {
    if (typeof window === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        const topMost = visible[0];
        if (topMost?.target instanceof HTMLElement) {
          const stageId = topMost.target.dataset.stageId;
          if (stageId) onActiveStageChange(stageId);
        }
      },
      {
        root: null,
        threshold: 0.25,
        rootMargin: "-35% 0px -50% 0px",
      },
    );

    stageRefs.current.forEach((element) => {
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [onActiveStageChange, stages]);

  return (
    <section className="relative space-y-10 py-2">
      <div className="pointer-events-none absolute bottom-2 left-1/2 top-2 w-px -translate-x-1/2 bg-gradient-to-b from-olive/10 via-gold/15 to-olive/10" />

      {stages.map((stage, index) => (
        <StageSection
          key={stage.id}
          stage={stage}
          index={index}
          stageRef={(element) => {
            stageRefs.current.set(stage.id, element);
          }}
          onNodeSelect={onNodeSelect}
        />
      ))}
    </section>
  );
}

function StageSection({
  stage,
  index,
  stageRef,
  onNodeSelect,
}: {
  stage: TrackStageView;
  index: number;
  stageRef: (element: HTMLDivElement | null) => void;
  onNodeSelect: (node: TrackNodeView, rect: DOMRect) => void;
}) {
  const alignLeft = index % 2 === 0;

  return (
    <section
      ref={stageRef}
      data-stage-id={stage.id}
      className={cn("space-y-3", alignLeft ? "pr-2" : "pl-2")}
    >
      <StageBanner stage={stage} alignLeft={alignLeft} />
      <StageLane stage={stage} alignLeft={alignLeft} onNodeSelect={onNodeSelect} />
    </section>
  );
}

function StageBanner({ stage, alignLeft }: { stage: TrackStageView; alignLeft: boolean }) {
  const stateTone =
    stage.state === "active"
      ? "border-gold/35 bg-ivory shadow-[0_12px_30px_rgba(36,32,24,0.05)]"
      : stage.state === "completed"
        ? "border-olive/10 bg-cream/40"
        : stage.state === "preview"
          ? "border-olive/10 bg-ivory/85"
          : "border-olive/8 bg-ivory/65 opacity-95";

  return (
    <div
      className={cn(
        "rounded-[1.75rem] border px-4 py-4",
        stateTone,
        alignLeft ? "mr-auto w-[92%]" : "ml-auto w-[92%]",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
            Nivel {stage.index} · {stage.duration}
          </p>
          <h4 className="mt-1 font-serif text-[1.35rem] italic leading-tight text-olive text-balance">
            {stage.name}
          </h4>
          <p className="mt-0.5 text-xs text-charcoal/60">{stage.subtitle}</p>
        </div>

        <div className="shrink-0 text-right">
          <Chip
            tone={stage.state === "active" ? "gold" : stage.state === "completed" ? "olive" : "ivory"}
            fontSize="xs"
          >
            {stageStateLabel(stage.state)}
          </Chip>
          {stage.state === "active" ? (
            <p className="mt-2 font-serif text-lg italic text-olive">{stage.progress}%</p>
          ) : null}
        </div>
      </div>

      <div className="mt-3">
        <ProgressBar
          value={stage.progress}
          tone={stage.state === "active" ? "olive" : stage.state === "completed" ? "green" : "gold"}
        />
      </div>

      <p className="mt-2 text-[11px] leading-relaxed text-charcoal/60">{stage.bannerCopy}</p>
      <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-charcoal/45">
        {stage.bannerHelper}
      </p>
    </div>
  );
}

function StageLane({
  stage,
  alignLeft,
  onNodeSelect,
}: {
  stage: TrackStageView;
  alignLeft: boolean;
  onNodeSelect: (node: TrackNodeView, rect: DOMRect) => void;
}) {
  const laneHeight = Math.max(280, stage.nodes.length * 170 + 40);
  const points = stage.nodes.map((node, index) => {
    const x = placementX(node.placement);
    const y = 58 + index * 170;
    return { x, y };
  });
  const pathD = buildSmoothPath(points);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[2rem] border border-olive/8 bg-gradient-to-b from-ivory to-cream/35 shadow-[0_8px_28px_rgba(36,32,24,0.05)]",
        alignLeft ? "ml-0 mr-10" : "ml-10 mr-0",
      )}
      style={{ minHeight: laneHeight }}
    >
      <svg
        viewBox={`0 0 1000 ${laneHeight}`}
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d={pathD}
          fill="none"
          stroke="#D8CFBD"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.95"
        />
        <path
          d={pathD}
          fill="none"
          stroke="#F7F1E6"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        />
      </svg>

      <div className="relative h-full">
        {stage.nodes.map((node, index) => (
          <TrackNodeButton
            key={node.id}
            node={node}
            top={58 + index * 170}
            left={placementX(node.placement)}
            onNodeSelect={onNodeSelect}
          />
        ))}
      </div>
    </div>
  );
}

function TrackNodeButton({
  node,
  top,
  left,
  onNodeSelect,
}: {
  node: TrackNodeView;
  top: number;
  left: number;
  onNodeSelect: (node: TrackNodeView, rect: DOMRect) => void;
}) {
  const stateTone =
    node.nodeState === "completed"
      ? "bg-olive text-ivory shadow-[0_8px_20px_rgba(63,61,37,0.16)]"
      : node.nodeState === "active"
        ? "bg-gold text-olive shadow-[0_16px_30px_rgba(195,164,108,0.25)] ring-[10px] ring-gold/12"
        : "bg-[#F3EDE0] text-charcoal/35 ring-4 ring-ivory ring-1 ring-olive/8";

  return (
    <button
      type="button"
      aria-label={node.classTitle}
      onClick={(event) => onNodeSelect(node, event.currentTarget.getBoundingClientRect())}
      className="absolute z-10 flex w-[210px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-center transition-transform active:scale-[0.98]"
      style={{ left: `${left}%`, top }}
    >
      <span
        className={cn(
          "grid size-[62px] place-items-center rounded-full border border-transparent",
          stateTone,
          node.nodeState === "active" ? "size-[66px]" : "",
        )}
      >
        {node.nodeState === "completed" ? (
          <Check className="size-5" strokeWidth={3} />
        ) : node.nodeState === "active" ? (
          <span className="font-serif text-lg italic">{node.sequenceIndex}</span>
        ) : (
          <Lock className="size-4" strokeWidth={2.2} />
        )}
      </span>

      <div className="space-y-0.5 px-1">
        <p className="line-clamp-2 text-[11px] font-medium leading-snug text-olive">
          {node.classTitle}
        </p>
        <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal/50">
          {node.classDayLabel}
        </p>
      </div>
    </button>
  );
}

function TrackNodeTooltip({
  selectedNode,
  onClose,
}: {
  selectedNode: SelectedNode;
  onClose: () => void;
}) {
  const titleId = useRef(`tooltip-${selectedNode.node.id}-${Math.random().toString(36).slice(2, 8)}`);

  const xTransform =
    selectedNode.side === "left"
      ? "translateX(-100%)"
      : selectedNode.side === "right"
        ? "translateX(0)"
        : "translateX(-50%)";
  const yTransform = selectedNode.vertical === "above" ? "translateY(-100%)" : "translateY(0)";
  const transform = `${xTransform} ${yTransform}`;

  const isConfirmed = selectedNode.node.attendanceState === "confirmed";
  const ctaTone = selectedNode.node.nodeState === "locked" ? "bg-cream text-charcoal/40" : "bg-gold text-olive";

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-charcoal/30" aria-hidden="true" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId.current}
        className="absolute"
        style={{
          left: selectedNode.left,
          top: selectedNode.top,
          width: selectedNode.width,
          transform,
          transformOrigin:
            selectedNode.side === "left"
              ? selectedNode.vertical === "above"
                ? "right bottom"
                : "right top"
              : selectedNode.side === "right"
                ? selectedNode.vertical === "above"
                  ? "left bottom"
                  : "left top"
                : selectedNode.vertical === "above"
                  ? "center bottom"
                  : "center top",
        } as CSSProperties}
      >
        <div className="overflow-hidden rounded-[1.5rem] border border-olive/10 bg-ivory/98 p-4 shadow-[0_18px_50px_rgba(36,32,24,0.18)] backdrop-blur-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p id={titleId.current} className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                {selectedNode.node.stageName}
              </p>
              <h4 className="mt-1 font-serif text-xl italic leading-tight text-olive text-balance">
                {selectedNode.node.classTitle}
              </h4>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-cream/70 text-olive ring-1 ring-olive/10"
              aria-label="Cerrar"
            >
              <X className="size-4" strokeWidth={2} />
            </button>
          </div>

          <div className="mt-3 space-y-3">
            <InfoRow icon={<Clock className="size-3.5" />} label="Horario" value={selectedNode.node.classDayLabel} />
            <InfoRow icon={<MapPin className="size-3.5" />} label="Lugar" value={`${selectedNode.node.teacherName} · ${selectedNode.node.studioName}`} />
            <InfoRow
              icon={<Sparkles className="size-3.5" />}
              label="Objetivo actual"
              value={selectedNode.node.objectiveCurrent}
            />

            {selectedNode.node.attendanceLabel ? (
              <InfoRow
                icon={<TrendingUp className="size-3.5" />}
                label="Asistencia"
                value={selectedNode.node.attendanceLabel}
              />
            ) : null}
          </div>

          <div className="mt-4 flex items-center gap-3">
            {selectedNode.node.nodeState === "locked" ? (
              <button
                type="button"
                disabled
                className={cn(
                  "inline-flex flex-1 items-center justify-center rounded-2xl px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.12em]",
                  ctaTone,
                )}
              >
                Bloqueado
              </button>
            ) : (
              <Link
                to="/clases/$id"
                params={{ id: selectedNode.node.classId }}
                className={cn(
                  "inline-flex flex-1 items-center justify-center rounded-2xl px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.12em]",
                  ctaTone,
                )}
              >
                {selectedNode.node.ctaLabel}
              </Link>
            )}
          </div>

          <p className="mt-2 text-[10px] text-charcoal/55">
            {isConfirmed ? "Sesión ya marcada como confirmada." : "Toca fuera para cerrar."}
          </p>
        </div>
      </div>
    </div>
  );
}

function MilestoneFooter({
  activeStage,
  nextStage,
}: {
  activeStage?: TrackStageView;
  nextStage?: TrackStageView;
}) {
  if (!activeStage) return null;

  const complete = activeStage.state === "completed" || activeStage.progress >= 100;

  return (
    <PremiumCard className="space-y-3 bg-gradient-to-br from-ivory to-cream/35 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
            Hito actual
          </p>
          <h3 className="mt-1 font-serif text-xl italic leading-tight text-olive">
            {activeStage.name}
          </h3>
          <p className="mt-1 text-xs text-charcoal/60">{activeStage.bannerHelper}</p>
        </div>

        <span className="inline-flex items-center gap-1 rounded-full bg-olive/6 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive">
          <TrendingUp className="size-3.5" />
          {activeStage.progress}%
        </span>
      </div>

      <div className="rounded-[1.25rem] bg-cream/35 p-3 ring-1 ring-olive/8">
        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
          Próximo paso
        </p>
        <p className="mt-1 text-sm leading-relaxed text-charcoal/75">
          {complete
            ? "Nivel completado. El siguiente tramo ya está listo para abrirse."
            : activeStage.content}
        </p>
      </div>

      {complete ? (
        <div className="rounded-[1.25rem] bg-green-100 px-4 py-3 text-green-800 ring-1 ring-green-200">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em]">
            Microcelebración
          </p>
          <p className="mt-1 text-sm">Has desbloqueado el siguiente hito.</p>
        </div>
      ) : null}

      {nextStage ? (
        <Link
          to="/clases"
          search={{ tab: "pensum" } as never}
          className="flex items-center justify-between rounded-2xl bg-olive px-4 py-3 text-ivory ring-1 ring-olive/10"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
            Siguiente etapa · {nextStage.name}
          </span>
          <ChevronRight className="size-4" strokeWidth={2.25} />
        </Link>
      ) : null}
    </PremiumCard>
  );
}

function ProgressBar({
  value,
  tone = "olive",
}: {
  value: number;
  tone?: "olive" | "gold" | "green";
}) {
  const safeValue = Math.max(0, Math.min(100, value));
  const fillClass =
    tone === "gold"
      ? "bg-gradient-to-r from-gold to-ivory"
      : tone === "green"
        ? "bg-success"
        : "bg-gradient-to-r from-olive to-gold";

  return (
    <div className="h-2 overflow-hidden rounded-full bg-cream">
      <div className={cn("h-full rounded-full transition-all", fillClass)} style={{ width: `${safeValue}%` }} />
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[1rem] bg-cream/35 px-3 py-2 ring-1 ring-olive/8">
      <div className="flex items-start gap-2">
        <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-ivory text-olive ring-1 ring-olive/10">
          {icon}
        </span>
        <div className="min-w-0">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-gold">{label}</p>
          <p className="mt-0.5 text-sm leading-relaxed text-charcoal/75">{value}</p>
        </div>
      </div>
    </div>
  );
}

function stageStateLabel(state: TrackStageState) {
  if (state === "completed") return "Completado";
  if (state === "active") return "Activo";
  if (state === "preview") return "Preview";
  return "Bloqueado";
}

function placementX(placement: NodePlacement) {
  if (placement === "left") return 18;
  if (placement === "right") return 82;
  return 50;
}

function buildSmoothPath(points: { x: number; y: number }[]) {
  if (!points.length) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let path = `M ${points[0].x} ${points[0].y}`;

  for (let index = 1; index < points.length; index += 1) {
    const prev = points[index - 1];
    const curr = points[index];
    const midY = prev.y + (curr.y - prev.y) / 2;
    path += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
  }

  return path;
}

function buildTooltipPlacement(
  node: TrackNodeView,
  rect: DOMRect,
  viewportWidth: number,
  viewportHeight: number,
): SelectedNode {
  const width = Math.min(320, Math.max(280, viewportWidth - 24));
  const estimatedHeight = 250;

  const side: TooltipSide =
    rect.right + width + 24 < viewportWidth
      ? "right"
      : rect.left - width - 24 > 0
        ? "left"
        : "center";

  const vertical: TooltipVertical =
    rect.bottom + estimatedHeight + 24 < viewportHeight ? "below" : "above";

  const leftAnchor =
    side === "right"
      ? Math.min(Math.max(12, rect.right + 12), viewportWidth - width - 12)
      : side === "left"
        ? Math.max(width + 12, Math.min(viewportWidth - 12, rect.left - 12))
        : Math.min(
            Math.max(width / 2 + 12, rect.left + rect.width / 2),
            viewportWidth - width / 2 - 12,
          );

  const topAnchor = vertical === "above" ? Math.max(12, rect.top - 12) : Math.min(viewportHeight - 12, rect.bottom + 12);

  return {
    node,
    left: leftAnchor,
    top: topAnchor,
    width,
    side,
    vertical,
  };
}
