import { Link } from "@tanstack/react-router";
import { ChevronRight, Check } from "lucide-react";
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

export function MiniCaminoV2({ className }: MiniCaminoProps) {
  const { activeDiscipline } = gamificationProfile;

  const activeProgram = pensumPrograms.find((p) => p.id === activeDiscipline);

  if (!activeProgram) return null;

  const currentStage = getCurrentStage(activeProgram);
  const previousStage = getPreviousStage(activeProgram);
  const nextStage = getNextStage(activeProgram);

  if (!currentStage) return null;

  const completedClasses = currentStage.classes.filter((c) => c.status === "done").length;
  const totalClasses = currentStage.classes.length;
  const progressPercent = Math.round(currentStage.progress * 100);

  return (
    <Link
      to="/clases"
      search={{ tab: "pensum" }}
      className={cn("block", className)}
    >
      <div className="rounded-2xl border border-olive/10 bg-ivory p-4 transition-all active:scale-[0.99] hover:border-olive/20">
        {/* Timeline de trayectoria */}
        <div className="flex items-center gap-3 mb-4">
          {/* Etapa completada */}
          {previousStage && (
            <>
              <div className="flex size-6 items-center justify-center rounded-full bg-olive text-ivory shrink-0">
                <Check className="h-3 w-3" strokeWidth={3} />
              </div>
              <div className="flex-1 h-px bg-olive/30" />
            </>
          )}

          {/* Etapa actual */}
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-full bg-gold text-olive ring-2 ring-gold/30 shrink-0">
              <span className="text-xs font-bold">{currentStage.index}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-olive truncate">{currentStage.name}</p>
            </div>
          </div>

          {/* Siguiente etapa */}
          {nextStage && (
            <>
              <div className="flex-1 h-px bg-olive/20" />
              <div className="flex size-6 items-center justify-center rounded-full bg-cream text-charcoal/40 ring-1 ring-olive/15 shrink-0">
                <span className="text-[10px] font-medium">{nextStage.index}</span>
              </div>
            </>
          )}
        </div>

        {/* Progreso de etapa actual */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-charcoal/70">
              <span className="font-medium text-olive">{progressPercent}%</span> de tu etapa actual
            </p>
            <span className="text-xs text-charcoal/50">
              {completedClasses}/{totalClasses} clases
            </span>
          </div>
          <div className="h-2 rounded-full bg-olive/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-olive to-gold transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Preview de siguiente */}
        {nextStage && (
          <div className="flex items-center justify-between pt-3 border-t border-olive/10">
            <p className="text-xs text-charcoal/50">
              Siguiente: <span className="text-charcoal/70">{nextStage.name}</span>
            </p>
          </div>
        )}

        {/* CTA */}
        <div className="flex items-center justify-end pt-3">
          <span className="text-xs font-medium text-olive flex items-center gap-1">
            Ver tu camino
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
