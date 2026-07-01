import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Lock,
  Music2,
  Sparkles,
  Star,
  Trophy,
  X,
} from "lucide-react";

type DisciplineId = "salsa-cubana" | "salsa-on1" | "bachata" | "merengue";

type StageState = "completed" | "current" | "future";
type ClassState = "completed" | "current" | "locked";
type PracticeState = "completed" | "available" | "locked";
type ExamState = "approved" | "available" | "locked";

type PracticeMock = {
  id: string;
  label: string;
  state: PracticeState;
};

type ClassMock = {
  id: string;
  title: string;
  state: ClassState;
  practice: PracticeMock | null;
};

type ExamMock = {
  title: string;
  state: ExamState;
  subtitle?: string;
  requirements?: string[];
};

type StageMock = {
  id: string;
  title: string;
  subtitle: string;
  state: StageState;
  progressLabel: string;
  progress: number;
  classes: ClassMock[];
  exam: ExamMock | null;
};

type DisciplineMock = {
  id: DisciplineId;
  label: string;
  xp: number;
  currentStageLabel: string;
  stats: {
    attendance: string;
    practice: string;
  };
  stages: StageMock[];
};

type SelectedItem =
  | {
      kind: "stage";
      title: string;
      subtitle: string;
      state: StageState;
      progressLabel: string;
      progress: number;
      extra?: string[];
    }
  | {
      kind: "class";
      title: string;
      subtitle: string;
      state: ClassState;
      practiceLabel?: string;
      extra?: string[];
    }
  | {
      kind: "practice";
      title: string;
      subtitle: string;
      state: PracticeState;
      extra?: string[];
    }
  | {
      kind: "exam";
      title: string;
      subtitle: string;
      state: ExamState;
      requirements?: string[];
      extra?: string[];

    };

const makePractice = (label: string, state: PracticeState): PracticeMock => ({
  id: label.toLowerCase().replace(/\s+/g, "-"),
  label,
  state,
});

const makeClass = (
  title: string,
  state: ClassState,
  practice: PracticeMock | null,
): ClassMock => ({
  id: title.toLowerCase().replace(/\s+/g, "-"),
  title,
  state,
  practice,
});

const makeCompletedStage = (
  title: string,
  subtitle: string,
  progressLabel: string,
  classes: ClassMock[],
  exam: ExamMock | null,
): StageMock => ({
  id: title.toLowerCase().replace(/\s+/g, "-"),
  title,
  subtitle,
  state: "completed",
  progressLabel,
  progress: 100,
  classes,
  exam,
});

const makeCurrentStage = (
  title: string,
  subtitle: string,
  progressLabel: string,
  progress: number,
  classes: ClassMock[],
  exam: ExamMock | null,
): StageMock => ({
  id: title.toLowerCase().replace(/\s+/g, "-"),
  title,
  subtitle,
  state: "current",
  progressLabel,
  progress,
  classes,
  exam,
});

const makeFutureStage = (
  title: string,
  subtitle: string,
  progressLabel: string,
  classes: ClassMock[],
  exam: ExamMock | null,
): StageMock => ({
  id: title.toLowerCase().replace(/\s+/g, "-"),
  title,
  subtitle,
  state: "future",
  progressLabel,
  progress: 0,
  classes,
  exam,
});

const disciplines: DisciplineMock[] = [
  {
    id: "salsa-cubana",
    label: "Salsa Cubana",
    xp: 340,
    currentStageLabel: "Sămânță",
    stats: {
      attendance: "3 semanas",
      practice: "5 días",
    },
    stages: [
      makeCompletedStage(
        "Preparación del Terreno",
        "Las bases",
        "2 clases completadas",
        [
          makeClass("Postura y peso", "completed", makePractice("Práctica completada", "completed")),
          makeClass("Tiempo musical", "completed", makePractice("Práctica completada", "completed")),
        ],
        {
          title: "Examen de entrada",
          state: "approved",
          subtitle: "Aprobado · primer hito del recorrido",
        },
      ),
      makeCurrentStage(
        "Sămânță",
        "Baile social",
        "2 de 4 clases",
        50,
        [
          makeClass("Paso básico On2", "completed", makePractice("Práctica completada", "completed")),
          makeClass("Vuelta derecha", "completed", makePractice("Práctica disponible", "available")),
          makeClass("Vuelta izquierda", "current", makePractice("Práctica sugerida", "available")),
          makeClass("Cross-body lead", "locked", null),
        ],
        {
          title: "Examen Sămânță",
          state: "locked",
          subtitle: "Completa las 4 clases de la etapa",
          requirements: [
            "Completar las 4 clases de la etapa",
            "Mantener la asistencia requerida",
            "Validación del instructor",
          ],
        },
      ),
      makeFutureStage(
        "Plantă",
        "Salsa / Timba cubana",
        "3 clases",
        [
          makeClass("Dile que no", "locked", null),
          makeClass("Setenta", "locked", null),
          makeClass("Ochenta", "locked", null),
        ],
        {
          title: "Examen Plantă",
          state: "locked",
          subtitle: "Disponible cuando completes la etapa",
          requirements: ["Completar las clases previas", "Aprobar el examen de Sămânță"],
        },
      ),
      makeFutureStage(
        "Tufă",
        "Salsa línea On1",
        "2 clases",
        [
          makeClass("Guapea avanzado", "locked", null),
          makeClass("Combinaciones", "locked", null),
        ],
        {
          title: "Examen Tufá",
          state: "locked",
          subtitle: "Hito final del ciclo actual",
          requirements: ["Completar Plantă", "Validación del instructor"],
        },
      ),
    ],
  },
  {
    id: "salsa-on1",
    label: "Salsa On1",
    xp: 220,
    currentStageLabel: "Base line",
    stats: {
      attendance: "2 semanas",
      practice: "4 días",
    },
    stages: [
      makeCompletedStage(
        "Inicio",
        "Fundamentos On1",
        "1 clase completada",
        [
          makeClass("Timing y base", "completed", makePractice("Práctica completada", "completed")),
        ],
        {
          title: "Examen de inicio",
          state: "approved",
          subtitle: "Aprobado · base sólida",
        },
      ),
      makeCurrentStage(
        "Base line",
        "Conexión y desplazamiento",
        "1 de 3 clases",
        33,
        [
          makeClass("Cross body lead", "completed", makePractice("Práctica completada", "completed")),
          makeClass("Travel basic", "current", makePractice("Práctica disponible", "available")),
          makeClass("Turn prep", "locked", null),
        ],
        {
          title: "Examen Base line",
          state: "available",
          subtitle: "Listo para presentar",
          requirements: ["Completar la clase actual", "Revisar material de apoyo"],
        },
      ),
      makeFutureStage(
        "Flow line",
        "Secuencias y estilo",
        "3 clases",
        [
          makeClass("Secuencia 1", "locked", null),
          makeClass("Secuencia 2", "locked", null),
          makeClass("Styling", "locked", null),
        ],
        {
          title: "Examen Flow line",
          state: "locked",
          subtitle: "Se habilita al completar Base line",
          requirements: ["Completar Base line"],
        },
      ),
    ],
  },
  {
    id: "bachata",
    label: "Bachata",
    xp: 180,
    currentStageLabel: "Conexión",
    stats: {
      attendance: "2 semanas",
      practice: "3 días",
    },
    stages: [
      makeCompletedStage(
        "Raíz",
        "Paso básico y conteo",
        "1 clase completada",
        [
          makeClass("Paso básico", "completed", makePractice("Práctica completada", "completed")),
        ],
        {
          title: "Examen Raíz",
          state: "approved",
          subtitle: "Aprobado · primera base",
        },
      ),
      makeCurrentStage(
        "Conexión",
        "Musicalidad y pareja",
        "1 de 3 clases",
        33,
        [
          makeClass("Conducción suave", "completed", makePractice("Práctica completada", "completed")),
          makeClass("Peso y abrazo", "current", makePractice("Práctica sugerida", "available")),
          makeClass("Giro básico", "locked", null),
        ],
        {
          title: "Examen Conexión",
          state: "locked",
          subtitle: "Pendiente al completar la etapa",
          requirements: ["Completar las clases de la etapa", "Aprobación del instructor"],
        },
      ),
      makeFutureStage(
        "Expresión",
        "Estilo y secuencias",
        "2 clases",
        [
          makeClass("Styling torseo", "locked", null),
          makeClass("Secuencia social", "locked", null),
        ],
        {
          title: "Examen Expresión",
          state: "locked",
          subtitle: "Se habilita en la siguiente etapa",
          requirements: ["Completar Conexión"],
        },
      ),
    ],
  },
  {
    id: "merengue",
    label: "Merengue",
    xp: 95,
    currentStageLabel: "Ritmo base",
    stats: {
      attendance: "1 semana",
      practice: "2 días",
    },
    stages: [
      makeCompletedStage(
        "Pulso",
        "Ritmo y coordinación",
        "1 clase completada",
        [
          makeClass("Ritmo base", "completed", makePractice("Práctica completada", "completed")),
        ],
        {
          title: "Examen Pulso",
          state: "approved",
          subtitle: "Aprobado",
        },
      ),
      makeCurrentStage(
        "Ritmo base",
        "Desplazamiento y coordinación",
        "1 de 2 clases",
        50,
        [
          makeClass("Paso lateral", "current", makePractice("Práctica disponible", "available")),
          makeClass("Vuelta básica", "locked", null),
        ],
        {
          title: "Examen Ritmo base",
          state: "available",
          subtitle: "Listo para presentar",
          requirements: ["Completar la clase actual"],
        },
      ),
    ],
  },
];

const tourSteps = [
  {
    title: "Tu camino",
    body: "Aquí verás tu recorrido académico como bailador. El foco siempre es el progreso.",
  },
  {
    title: "Etapa actual",
    body: "La etapa donde estás trabajando se muestra expandida y con mayor contraste.",
  },
  {
    title: "Clases y prácticas",
    body: "Cada clase es un nodo principal. Debajo puedes ver su práctica conectada como subnodo.",
  },
  {
    title: "Exámenes",
    body: "Los exámenes se ven distintos a una clase y se destacan cuando están listos.",
  },
  {
    title: "Futuro visible",
    body: "Puedes ver las próximas etapas antes de llegar a ellas. Permanecen visibles pero bloqueadas.",
  },
  {
    title: "Rachas",
    body: "Tu constancia también se ve aquí: asistencia y práctica viven como apoyo motivacional.",
  },
];

export const Route = createFileRoute("/_tabs/my_path")({
  head: () => ({
    meta: [
      { title: "Mi Camino — CERES Arts Company" },
      { name: "description", content: "Tu recorrido académico como bailador." },
    ],
  }),
  component: MyPathScreen,
});

export function MyPathScreen() {
  const [activeDisciplineId, setActiveDisciplineId] = useState<DisciplineId>("salsa-cubana");
  const [selected, setSelected] = useState<SelectedItem | null>(null);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);

  const currentStageRef = useRef<HTMLDivElement | null>(null);

  const activeDiscipline = useMemo(
    () => disciplines.find((discipline) => discipline.id === activeDisciplineId) ?? disciplines[0],
    [activeDisciplineId],
  );

  useEffect(() => {
    requestAnimationFrame(() => {
      currentStageRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
  }, [activeDisciplineId]);

  const currentStage = activeDiscipline.stages.find((stage) => stage.state === "current");

  return (
    <div className="min-h-screen bg-cream pb-28">
      <header className="px-6 pt-10">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Tu pista
            </span>
            <h1 className="font-serif text-4xl italic text-olive">Mi Camino</h1>
            <p className="text-sm text-charcoal/60">Sigue construyendo tu movimiento</p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#f3ecd9] px-3 py-1.5 text-sm font-semibold text-gold">
              <Sparkles className="size-4" />
              {activeDiscipline.xp} XP
            </div>

            <button
              type="button"
              onClick={() => {
                setTourIndex(0);
                setTourOpen(true);
              }}
              className="rounded-full border border-gold/15 bg-white/75 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-olive transition active:scale-[0.98]"
            >
              Ver tour guiado
            </button>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <StatPill
            icon={<CalendarDays className="size-4" />}
            label="Asistencia"
            value={activeDiscipline.stats.attendance}
            tone="warm"
          />
          <StatPill
            icon={<Music2 className="size-4" />}
            label="Práctica"
            value={activeDiscipline.stats.practice}
            tone="cool"
          />
        </div>

        <div className="mt-4 rounded-[1.75rem] border border-gold/15 bg-[#faf6ed] p-4 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold/80">
                Introducción rápida
              </p>
              <h2 className="mt-1 font-serif text-2xl italic text-olive">Tu recorrido está vivo</h2>
            </div>

            <button
              type="button"
              onClick={() => {
                setTourIndex(0);
                setTourOpen(true);
              }}
              className="inline-flex items-center gap-1 rounded-full bg-olive px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory"
            >
              Abrir guía <ChevronRight className="size-3.5" />
            </button>
          </div>

          <p className="mt-2 text-sm leading-6 text-charcoal/65">
            Aquí verás tu etapa actual, las clases completadas, la clase que estás trabajando,
            las prácticas conectadas y los exámenes que te acercan al siguiente nivel.
          </p>
        </div>
      </header>

      <section className="px-6 pt-5">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {disciplines.map((discipline) => {
            const active = discipline.id === activeDisciplineId;

            return (
              <button
                key={discipline.id}
                type="button"
                onClick={() => setActiveDisciplineId(discipline.id)}
                className={[
                  "shrink-0 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition",
                  active
                    ? "bg-olive text-gold shadow-sm"
                    : "border border-olive/10 bg-white/70 text-charcoal/60 active:scale-[0.98]",
                ].join(" ")}
              >
                {discipline.label}
              </button>
            );
          })}
        </div>
      </section>

      <main className="px-6 pt-5">
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-10 w-px bg-olive/10" />

          <div className="space-y-4">
            {activeDiscipline.stages.map((stage) => (
              <StageBlock
                key={stage.id}
                stage={stage}
                currentStageRef={currentStageRef}
                onSelect={setSelected}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 pb-4 text-xs uppercase tracking-[0.18em] text-charcoal/45">
          <span className="inline-flex size-7 items-center justify-center rounded-full border border-dashed border-gold/25 bg-white/70 text-gold">
            <Star className="size-3.5" />
          </span>
          <span>Fin del pensum actual</span>
        </div>

        {currentStage ? (
          <div className="mt-2 rounded-[1.5rem] border border-gold/15 bg-[#fbf7ef] p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold/80">
              Tu etapa actual
            </p>
            <h3 className="mt-1 font-serif text-2xl italic text-olive">{currentStage.title}</h3>
            <p className="mt-1 text-sm text-charcoal/65">
              {currentStage.subtitle} · {currentStage.progressLabel}
            </p>
          </div>
        ) : null}
      </main>

      {selected ? <DetailSheet selected={selected} onClose={() => setSelected(null)} /> : null}

      {tourOpen ? (
        <TourOverlay
          step={tourSteps[tourIndex]}
          stepIndex={tourIndex}
          totalSteps={tourSteps.length}
          onClose={() => setTourOpen(false)}
          onBack={() => setTourIndex((current) => Math.max(0, current - 1))}
          onNext={() =>
            setTourIndex((current) => {
              if (current >= tourSteps.length - 1) return current;
              return current + 1;
            })
          }
          hasNext={tourIndex < tourSteps.length - 1}
        />
      ) : null}
    </div>
  );
}

function StageBlock({
  stage,
  currentStageRef,
  onSelect,
}: {
  stage: StageMock;
  currentStageRef: React.RefObject<HTMLDivElement | null>;
  onSelect: (value: SelectedItem) => void;
}) {
  const isCompleted = stage.state === "completed";
  const isCurrent = stage.state === "current";
  const isFuture = stage.state === "future";

  return (
    <div className="relative pl-10">
      <div
        className={[
          "absolute left-0 top-6 grid size-10 place-items-center rounded-full border shadow-sm",
          isCompleted
            ? "border-[#314c36] bg-olive text-ivory"
            : isCurrent
              ? "border-gold/20 bg-gold text-olive"
              : "border-dashed border-[#d7cdbd] bg-[#f6efe4] text-[#9b8f7b]",
        ].join(" ")}
      >
        {isCompleted ? (
          <Check className="size-4" strokeWidth={2.5} />
        ) : isCurrent ? (
          <span className="size-3 rounded-full bg-olive animate-pulse" />
        ) : (
          <Lock className="size-4" strokeWidth={2.1} />
        )}
      </div>

      <div
        ref={isCurrent ? currentStageRef : undefined}
        className={[
          "overflow-hidden rounded-[1.75rem] border p-5 shadow-sm transition-all",
          isCompleted
            ? "border-black/5 bg-white/80"
            : isCurrent
              ? "border-gold/20 bg-white"
              : "border-black/5 bg-[#faf7f0] opacity-55",
        ].join(" ")}
      >
        <button
          type="button"
          onClick={() =>
            onSelect({
              kind: "stage",
              title: stage.title,
              subtitle: stage.subtitle,
              state: stage.state,
              progressLabel: stage.progressLabel,
              progress: stage.progress,
              extra:
                stage.state === "future"
                  ? ["Visible pero bloqueada", "Las clases futuras ya aparecen en el camino"]
                  : stage.state === "current"
                    ? ["La etapa activa se expande", "La clase actual se destaca"]
                    : ["Etapa completada", "Puedes revisarla en cualquier momento"],
            })
          }
          className="flex w-full items-start justify-between gap-3 text-left"
        >
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold/80">
              {isCompleted ? "Etapa completada" : isCurrent ? "Etapa actual" : "Etapa futura"}
            </p>
            <h3 className="mt-1 font-serif text-2xl italic leading-tight text-olive">
              {stage.title}
            </h3>
            <p className="mt-1 text-sm text-charcoal/60">{stage.subtitle}</p>
          </div>

          <div className="shrink-0 text-right">
            <div className="inline-flex items-center gap-1 rounded-full bg-[#f2ece0] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/65">
              {isCompleted ? (
                <>
                  <Check className="size-3.5 text-olive" /> Completada
                </>
              ) : isCurrent ? (
                <>
                  <Sparkles className="size-3.5 text-gold" /> Activa
                </>
              ) : (
                <>
                  <Lock className="size-3.5 text-charcoal/45" /> Bloqueada
                </>
              )}
            </div>
          </div>
        </button>

        <div className="mt-4">
          <div className="flex items-center justify-between text-sm text-charcoal/65">
            <span>{stage.progressLabel}</span>
            <span>{stage.progress}%</span>
          </div>

          <div className="mt-2 h-2 rounded-full bg-cream">
            <div
              className={[
                "h-full rounded-full transition-all",
                isCompleted ? "bg-olive" : isCurrent ? "bg-gold" : "bg-[#d8c8a5]",
              ].join(" ")}
              style={{ width: `${Math.max(stage.progress, isFuture ? 8 : 12)}%` }}
            />
          </div>
        </div>

        {isCompleted ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {stage.classes.map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1 rounded-full border border-olive/10 bg-[#f4f6f1] px-3 py-1 text-[11px] font-medium text-olive/80"
              >
                <Check className="size-3.5" />
                {item.title}
              </span>
            ))}

            {stage.exam ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-gold/15 bg-[#faf4e3] px-3 py-1 text-[11px] font-medium text-gold">
                <Trophy className="size-3.5" />
                {stage.exam.title}
              </span>
            ) : null}
          </div>
        ) : null}

        {isCurrent ? (
          <div className="relative mt-5">
            <div className="absolute left-[19px] top-2 bottom-12 w-px bg-olive/10" />
            <div className="space-y-4">
              {stage.classes.map((item) => (
                <ClassNode
                  key={item.id}
                  item={item}
                  onSelect={onSelect}
                />
              ))}

              {stage.exam ? (
                <ExamNode
                  exam={stage.exam}
                  onSelect={onSelect}
                />
              ) : null}
            </div>
          </div>
        ) : null}

        {isFuture ? (
          <div className="mt-5 space-y-3">
            {stage.classes.map((item) => (
              <FutureClassPreview key={item.id} title={item.title} />
            ))}

            {stage.exam ? (
              <div className="rounded-[1.25rem] border border-dashed border-[#d8cbb8] bg-white/55 p-3">
                <div className="flex items-start gap-3">
                  <div className="grid size-9 shrink-0 place-items-center rounded-full border border-dashed border-[#d8cbb8] bg-[#f8f2e7] text-[#b7a98f]">
                    <Lock className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/45">
                      Examen
                    </p>
                    <p className="mt-1 font-medium text-charcoal/55">{stage.exam.title}</p>
                    <p className="mt-1 text-sm text-charcoal/45">{stage.exam.subtitle}</p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function ClassNode({
  item,
  onSelect,
}: {
  item: ClassMock;
  onSelect: (value: SelectedItem) => void;
}) {
  const isCompleted = item.state === "completed";
  const isCurrent = item.state === "current";

  return (
    <div className="relative pl-12">
      <div
        className={[
          "absolute left-[2px] top-1 grid size-10 place-items-center rounded-full border shadow-sm",
          isCompleted
            ? "border-[#314c36] bg-olive text-ivory"
            : isCurrent
              ? "border-gold/20 bg-gold text-olive"
              : "border-dashed border-[#d7cdbd] bg-[#f6efe4] text-[#9b8f7b]",
        ].join(" ")}
      >
        {isCompleted ? (
          <Check className="size-4" strokeWidth={2.5} />
        ) : isCurrent ? (
          <span className="size-3 rounded-full bg-olive animate-pulse" />
        ) : (
          <Lock className="size-4" strokeWidth={2.1} />
        )}
      </div>

      <button
        type="button"
        onClick={() =>
          onSelect({
            kind: "class",
            title: item.title,
            subtitle: isCompleted
              ? "Clase completada"
              : isCurrent
                ? "Clase actual"
                : "Clase bloqueada",
            state: item.state,
            practiceLabel: item.practice?.label,
            extra:
              item.state === "completed"
                ? ["Clase cerrada", "La práctica posterior se puede revisar desde aquí"]
                : item.state === "current"
                  ? ["Aquí estás", "La práctica asociada aparece como subnodo"]
                  : ["Bloqueada hasta avanzar en la etapa"],
          })
        }
        className="flex w-full items-start gap-3 text-left"
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h4
                className={[
                  "font-medium",
                  isCompleted ? "text-olive" : isCurrent ? "text-olive" : "text-charcoal/45",
                ].join(" ")}
              >
                {item.title}
              </h4>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-charcoal/45">
                {isCompleted ? "Completada" : isCurrent ? "Aquí estás" : "Bloqueada"}
              </p>
            </div>

            {item.practice ? (
              <span
                className={[
                  "shrink-0 rounded-full px-3 py-1 text-[11px] font-medium",
                  item.practice.state === "completed"
                    ? "bg-[#edf4ef] text-[#4d6a59]"
                    : "bg-[#f8f2e5] text-[#9d7f43]",
                ].join(" ")}
              >
                {item.practice.label}
              </span>
            ) : null}
          </div>

          {item.practice ? <PracticeNode practice={item.practice} onSelect={onSelect} /> : null}
        </div>
      </button>
    </div>
  );
}

function PracticeNode({
  practice,
  onSelect,
}: {
  practice: PracticeMock;
  onSelect: (value: SelectedItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() =>
        onSelect({
          kind: "practice",
          title: practice.label,
          subtitle:
            practice.state === "completed"
              ? "Práctica validada"
              : practice.state === "available"
                ? "Práctica disponible"
                : "Práctica bloqueada",
          state: practice.state,
          extra:
            practice.state === "completed"
              ? ["El consumo del material ya quedó registrado"]
              : practice.state === "available"
                ? ["Visualiza el material posterior a clase", "La práctica suma a tu racha de práctica"]
                : ["Aún no aplica"],
        })
      }
      className="mt-2 flex w-full items-start gap-3 rounded-[1.25rem] border border-dashed border-transparent bg-transparent text-left"
    >
      <div className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-[#f8f2e7] text-[#b7975a]">
        <Music2 className="size-4" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-[#9b7a3e]">
          {practice.state === "completed"
            ? "Práctica completada"
            : practice.state === "available"
              ? "Práctica disponible"
              : "Práctica bloqueada"}
        </p>
        <p className="mt-1 text-sm text-charcoal/55">
          {practice.state === "completed"
            ? "Ya quedó validada como parte del progreso."
            : practice.state === "available"
              ? "Consulta el material para reforzar esta clase."
              : "Aún no se habilita para esta clase."}
        </p>
      </div>
    </button>
  );
}

function ExamNode({
  exam,
  onSelect,
}: {
  exam: ExamMock;
  onSelect: (value: SelectedItem) => void;
}) {
  const isApproved = exam.state === "approved";
  const isAvailable = exam.state === "available";

  return (
    <button
      type="button"
      onClick={() =>
        onSelect({
          kind: "exam",
          title: exam.title,
          subtitle:
            exam.state === "approved"
              ? "Examen aprobado"
              : exam.state === "available"
                ? "Examen disponible"
                : "Examen bloqueado",
          state: exam.state,
          requirements: exam.requirements,
        })
      }
      className="relative flex w-full items-start gap-3 text-left"
    >
      <div
        className={[
          "grid size-11 shrink-0 place-items-center rotate-45 rounded-[1.15rem] border shadow-sm",
          isApproved
            ? "border-[#314c36] bg-olive text-ivory"
            : isAvailable
              ? "border-gold/20 bg-gold text-olive"
              : "border-dashed border-[#d7cdbd] bg-[#f6efe4] text-[#9b8f7b]",
        ].join(" ")}
      >
        <div className="-rotate-45">
          {isApproved ? (
            <Trophy className="size-4.5" strokeWidth={2.1} />
          ) : isAvailable ? (
            <Sparkles className="size-4.5" strokeWidth={2.1} />
          ) : (
            <Lock className="size-4.5" strokeWidth={2.1} />
          )}
        </div>
      </div>

      <div className="min-w-0 flex-1 pt-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/45">
          Examen
        </p>
        <h4
          className={[
            "mt-1 font-medium",
            isApproved ? "text-olive" : isAvailable ? "text-olive" : "text-charcoal/45",
          ].join(" ")}
        >
          {exam.title}
        </h4>
        <p className="mt-1 text-sm text-charcoal/55">{exam.subtitle}</p>

        {exam.requirements?.length ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {exam.requirements.map((item) => (
              <span
                key={item}
                className="rounded-full border border-gold/10 bg-white/70 px-3 py-1 text-[11px] font-medium text-charcoal/60"
              >
                {item}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </button>
  );
}

function FutureClassPreview({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 rounded-[1.25rem] border border-dashed border-[#d8cbb8] bg-white/55 p-3">
      <div className="grid size-9 shrink-0 place-items-center rounded-full border border-dashed border-[#d8cbb8] bg-[#f8f2e7] text-[#b7a98f]">
        <Lock className="size-4" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/45">Clase futura</p>
        <p className="mt-1 font-medium text-charcoal/55">{title}</p>
      </div>
    </div>
  );
}

function DetailSheet({
  selected,
  onClose,
}: {
  selected: SelectedItem;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-40 bg-olive/55 backdrop-blur-[2px]">
      <button
        type="button"
        aria-label="Cerrar detalle"
        onClick={onClose}
        className="absolute inset-0"
      />
      <div className="absolute inset-x-0 bottom-0 rounded-t-[2rem] border border-white/30 bg-cream p-5 shadow-[0_-12px_50px_rgba(0,0,0,0.18)]">
        <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-olive/10" />

        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold/80">
              Detalle
            </p>
            <h3 className="mt-1 font-serif text-3xl italic text-olive">{selected.title}</h3>
            <p className="mt-1 text-sm text-charcoal/60">{selected.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-white/80 text-charcoal/65 ring-1 ring-black/5"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <DetailBadge selected={selected} />
        </div>

        {selected.extra?.length ? (
          <div className="mt-4 space-y-2">
            {selected.extra.map((line) => (
              <div
                key={line}
                className="rounded-2xl border border-black/5 bg-white/75 px-4 py-3 text-sm text-charcoal/70"
              >
                {line}
              </div>
            ))}
          </div>
        ) : null}

        {selected.kind === "exam" && selected.requirements?.length ? (
          <div className="mt-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold/80">
              Requisitos
            </p>
            <div className="mt-2 space-y-2">
              {selected.requirements.map((requirement) => (
                <div
                  key={requirement}
                  className="rounded-2xl border border-gold/12 bg-[#fbf6eb] px-4 py-3 text-sm text-charcoal/70"
                >
                  {requirement}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <button
          type="button"
          onClick={onClose}
          className="mt-5 inline-flex w-full items-center justify-center rounded-2xl bg-olive py-4 text-sm font-semibold uppercase tracking-[0.22em] text-ivory"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}

function DetailBadge({ selected }: { selected: SelectedItem }) {
  let label = "";
  let icon: ReactNode = null;
  let className = "";

  if (selected.kind === "stage") {
    label =
      selected.state === "completed"
        ? "Etapa completada"
        : selected.state === "current"
          ? "Etapa activa"
          : "Etapa futura";
    icon = selected.state === "completed" ? <Check className="size-3.5" /> : <Sparkles className="size-3.5" />;
    className =
      selected.state === "completed"
        ? "bg-[#edf4ef] text-[#4f6a59]"
        : selected.state === "current"
          ? "bg-[#fbf0cf] text-[#916f21]"
          : "bg-[#f2ece0] text-[#8a7d67]";
  }

  if (selected.kind === "class") {
    label =
      selected.state === "completed"
        ? "Clase completada"
        : selected.state === "current"
          ? "Clase actual"
          : "Clase bloqueada";
    icon =
      selected.state === "completed" ? <Check className="size-3.5" /> : <Lock className="size-3.5" />;
    className =
      selected.state === "completed"
        ? "bg-[#edf4ef] text-[#4f6a59]"
        : selected.state === "current"
          ? "bg-[#fbf0cf] text-[#916f21]"
          : "bg-[#f2ece0] text-[#8a7d67]";
  }

  if (selected.kind === "practice") {
    label =
      selected.state === "completed"
        ? "Práctica completada"
        : selected.state === "available"
          ? "Práctica disponible"
          : "Práctica bloqueada";
    icon =
      selected.state === "completed" ? <Check className="size-3.5" /> : <Music2 className="size-3.5" />;
    className =
      selected.state === "completed"
        ? "bg-[#edf4ef] text-[#4f6a59]"
        : selected.state === "available"
          ? "bg-[#fbf0cf] text-[#916f21]"
          : "bg-[#f2ece0] text-[#8a7d67]";
  }

  if (selected.kind === "exam") {
    label =
      selected.state === "approved"
        ? "Examen aprobado"
        : selected.state === "available"
          ? "Examen disponible"
          : "Examen bloqueado";
    icon =
      selected.state === "approved" ? <Trophy className="size-3.5" /> : <Star className="size-3.5" />;
    className =
      selected.state === "approved"
        ? "bg-[#edf4ef] text-[#4f6a59]"
        : selected.state === "available"
          ? "bg-[#fbf0cf] text-[#916f21]"
          : "bg-[#f2ece0] text-[#8a7d67]";
  }

  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]",
        className,
      ].join(" ")}
    >
      {icon}
      {label}
    </span>
  );
}

function TourOverlay({
  step,
  stepIndex,
  totalSteps,
  onClose,
  onBack,
  onNext,
  hasNext,
}: {
  step: { title: string; body: string };
  stepIndex: number;
  totalSteps: number;
  onClose: () => void;
  onBack: () => void;
  onNext: () => void;
  hasNext: boolean;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-olive/60 backdrop-blur-sm">
      <button
        type="button"
        aria-label="Cerrar tour"
        onClick={onClose}
        className="absolute inset-0"
      />
      <div className="absolute inset-x-0 bottom-0 rounded-t-[2rem] bg-cream p-5 shadow-[0_-12px_50px_rgba(0,0,0,0.18)]">
        <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-olive/10" />

        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold/80">
              Guía del camino
            </p>
            <h3 className="mt-1 font-serif text-3xl italic text-olive">{step.title}</h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-white/80 text-charcoal/65 ring-1 ring-black/5"
          >
            <X className="size-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-6 text-charcoal/70">{step.body}</p>

        <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-charcoal/45">
          <span>
            Paso {stepIndex + 1} de {totalSteps}
          </span>
          <span>{hasNext ? "Continúa" : "Último paso"}</span>
        </div>

        <div className="mt-4 flex gap-2">
          {Array.from({ length: totalSteps }).map((_, index) => (
            <span
              key={index}
              className={[
                "h-2 flex-1 rounded-full",
                index <= stepIndex ? "bg-gold" : "bg-cream",
              ].join(" ")}
            />
          ))}
        </div>

        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={onBack}
            disabled={stepIndex === 0}
            className="inline-flex flex-1 items-center justify-center rounded-2xl border border-gold/15 bg-white py-3 text-sm font-semibold text-olive disabled:opacity-40"
          >
            Anterior
          </button>

          <button
            type="button"
            onClick={hasNext ? onNext : onClose}
            className="inline-flex flex-1 items-center justify-center rounded-2xl bg-olive py-3 text-sm font-semibold text-ivory"
          >
            {hasNext ? "Siguiente" : "Finalizar"}
          </button>
        </div>
      </div>
    </div>
  );
}

function StatPill({
  icon,
  label,
  value,
  tone,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  tone: "warm" | "cool";
}) {
  return (
    <div
      className={[
        "inline-flex items-center gap-3 rounded-2xl px-3 py-2 shadow-sm ring-1",
        tone === "warm"
          ? "bg-[#f6f0e4] text-[#8c6f32] ring-[#dfcfa9]"
          : "bg-[#edf4ef] text-[#4f6a59] ring-[#c8d8ce]",
      ].join(" ")}
    >
      <div
        className={[
          "grid size-8 place-items-center rounded-full",
          tone === "warm" ? "bg-[#efe0bf]" : "bg-[#dce9e1]",
        ].join(" ")}
      >
        {icon}
      </div>

      <div className="min-w-0 leading-tight">
        <div className="text-[9px] font-semibold uppercase tracking-[0.2em] opacity-70">
          {label}
        </div>
        <div className="text-sm font-semibold">{value}</div>
      </div>
    </div>
  );
}