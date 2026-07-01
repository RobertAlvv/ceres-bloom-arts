import { Link } from "@tanstack/react-router";
import { ChevronRight, Layers, ArrowRight, Check } from "lucide-react";
import { ProgressRing } from "./ProgressRing";
import {
  gamificationProfile,
  pensumPrograms,
  type RoadmapProgram,
  type RoadmapStage,
} from "@/lib/mock/data";
import { cn } from "@/lib/utils";

function getCurrentStage(program: RoadmapProgram): RoadmapStage | undefined {
  return program.stages.find((s) => s.state === "current");
}

function getPreviousStage(program: RoadmapProgram): RoadmapStage | undefined {
  const currentIndex = program.stages.findIndex((s) => s.state === "current");
  return currentIndex > 0 ? program.stages[currentIndex - 1] : undefined;
}

function getNextStage(program: RoadmapProgram): RoadmapStage | undefined {
  const currentIndex = program.stages.findIndex((s) => s.state === "current");
  return currentIndex < program.stages.length - 1 ? program.stages[currentIndex + 1] : undefined;
}

interface MiniCaminoProps {
  className?: string;
}

export function MiniCamino({ className }: MiniCaminoProps) {
  const { activeDiscipline, enrolledDisciplines } = gamificationProfile;

  const activeProgram = pensumPrograms.find((p) => p.id === activeDiscipline);

  if (!activeProgram) {
    return null;
  }

  const currentStage = getCurrentStage(activeProgram);
  const previousStage = getPreviousStage(activeProgram);
  const nextStage = getNextStage(activeProgram);

  if (!currentStage) {
    return null;
  }

  const completedClasses = currentStage.classes.filter(
    (c) => c.status === "done"
  ).length;
  const totalClasses = currentStage.classes.length;
  const classesLeft = totalClasses - completedClasses;

  return (
    <Link
      to="/clases"
      search={{ tab: "pensum" }}
      className={cn("block", className)}
    >
      <div className="rounded-2xl border border-olive/12 bg-gradient-to-br from-ivory via-ivory to-cream/30 p-5 transition-all active:scale-[0.99] hover:border-olive/20 hover:shadow-soft">
        {/* Program header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
              {activeProgram.name}
            </span>
            {enrolledDisciplines > 1 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2 py-0.5 text-[9px] font-medium text-gold">
                <Layers className="h-2.5 w-2.5" />
                {enrolledDisciplines} discliplinas
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <ChevronRight className="h-4 w-4 text-olive/40" />
          </div>
        </div>

        {/* Journey timeline visualization */}
        <div className="mb-4">
          {/* Previous stage (completed) */}
          {previousStage && (
            <div className="flex items-center gap-2 mb-2 opacity-60">
              <div className="flex size-5 items-center justify-center rounded-full bg-olive text-ivory">
                <Check className="h-2.5 w-2.5" strokeWidth={3} />
              </div>
              <span className="text-xs text-charcoal/50 line-through">{previousStage.name}</span>
            </div>
          )}

          {/* Current stage (active) */}
          <div className="flex items-start gap-3">
            <div className="flex flex-col items-center">
              <div className="flex size-7 items-center justify-center rounded-full bg-gold text-olive ring-4 ring-gold/20">
                <span className="text-xs font-bold">{currentStage.index}</span>
              </div>
              <div className="w-0.5 flex-1 mt-1 bg-gradient-to-b from-gold/40 to-olive/20" style={{ minHeight: 32 }} />
            </div>
            <div className="flex-1 min-w-0 pb-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-flex items-center rounded-full bg-gold/15 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-olive">
                  Etapa actual
                </span>
              </div>
              <h3 className="font-serif text-lg text-olive leading-tight mb-1">
                {currentStage.name}
              </h3>
              <p className="text-xs text-charcoal/55 mb-3 line-clamp-1">
                {currentStage.content}
              </p>

              {/* Progress bar with narrative */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-charcoal/40">
                    {classesLeft > 0
                      ? `${classesLeft} clases restantes`
                      : "Lista para avanzar"}
                  </span>
                  <span className="text-[10px] font-medium text-olive">
                    {completedClasses}/{totalClasses}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-olive/8 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-olive via-olive to-gold transition-all duration-500"
                    style={{ width: `${currentStage.progress * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Next stage (preview) */}
          {nextStage && (
            <div className="flex items-center gap-3 opacity-50">
              <div className="flex size-7 items-center justify-center rounded-full bg-cream text-charcoal/35 ring-4 ring-ivory">
                <span className="text-xs font-medium">{nextStage.index}</span>
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] text-charcoal/40">Siguiente:</span>
                <p className="text-sm text-charcoal/60 truncate">{nextStage.name}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-charcoal/30" />
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-olive/10">
          <div className="flex items-center gap-2">
            <ProgressRing value={currentStage.progress} size={30} stroke={2.5} />
            <span className="text-xs text-charcoal/50">
              {Math.round(currentStage.progress * 100)}% de {currentStage.name.split(" ")[0]}
            </span>
          </div>
          <span className="text-xs font-medium text-olive flex items-center gap-1">
            Ver tu camino
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
