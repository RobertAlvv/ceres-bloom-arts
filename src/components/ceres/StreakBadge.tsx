import { Calendar, Music, TrendingUp } from "lucide-react";
import { gamificationProfile } from "@/lib/mock/data";
import { cn } from "@/lib/utils";

interface StreakBadgeProps {
  type: "attendance" | "practice";
  variant?: "compact" | "full" | "hero";
  className?: string;
}

export function StreakBadge({
  type,
  variant = "compact",
  className,
}: StreakBadgeProps) {
  const {
    currentAttendanceStreak,
    bestAttendanceStreak,
    currentPracticeStreak,
    bestPracticeStreak,
  } = gamificationProfile;

  const isAttendance = type === "attendance";
  const current = isAttendance ? currentAttendanceStreak : currentPracticeStreak;
  const best = isAttendance ? bestAttendanceStreak : bestPracticeStreak;

  const Icon = isAttendance ? Calendar : Music;
  const label = isAttendance ? "dias en pista" : "dias practicando";
  const accentColor = isAttendance ? "text-warm-accent" : "text-cool-accent";
  const bgLight = isAttendance ? "bg-warm-accent/15" : "bg-cool-accent/15";
  const bgLighter = isAttendance ? "bg-warm-accent/8" : "bg-cool-accent/8";

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-2 rounded-full px-3 py-1.5",
          bgLight,
          className
        )}
      >
        <Icon className={cn("h-3.5 w-3.5", accentColor)} />
        <span className="text-sm font-semibold text-charcoal">{current}</span>
      </div>
    );
  }

  if (variant === "hero") {
    const progressToBest = best > 0 ? current / best : 0;
    const isNearBest = progressToBest >= 0.7;

    return (
      <div className={cn("rounded-2xl p-4", bgLight, className)}>
        <div className="flex items-center gap-3">
          <div className={cn("rounded-xl p-2.5", bgLighter)}>
            <Icon className={cn("h-5 w-5", accentColor)} />
          </div>
          <div className="flex-1">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-charcoal">{current}</span>
              <span className="text-xs font-medium text-charcoal/50">{label}</span>
            </div>
            {current > 0 && (
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-1 flex-1 rounded-full bg-charcoal/10 overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all",
                      isAttendance ? "bg-warm-accent" : "bg-cool-accent"
                    )}
                    style={{ width: `${Math.min(progressToBest * 100, 100)}%` }}
                  />
                </div>
                <span className="text-[10px] text-charcoal/40">{best}</span>
              </div>
            )}
            {isNearBest && current < best && (
              <p className="mt-1 text-[10px] font-medium text-charcoal/50">
                A {best - current} dias de tu mejor marca
              </p>
            )}
            {current === best && current > 0 && (
              <p className="mt-1 text-[10px] font-medium flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                <span className={accentColor}>Tu mejor marca</span>
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className={cn("rounded-full p-2", bgLight)}>
        <Icon className={cn("h-4 w-4", accentColor)} />
      </div>
      <div className="flex-1">
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-semibold text-charcoal">{current}</span>
          <span className="text-xs text-charcoal/50">{label}</span>
        </div>
        {current < best && (
          <p className="text-[11px] text-charcoal/40">
            Tu mejor marca: {best} dias
          </p>
        )}
      </div>
    </div>
  );
}

interface StreakHeaderProps {
  className?: string;
}

export function StreakHeader({ className }: StreakHeaderProps) {
  const { currentAttendanceStreak, currentPracticeStreak } = gamificationProfile;

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      {/* Attendance streak */}
      <div className="inline-flex items-center gap-1.5 rounded-full bg-warm-accent/12 px-2.5 py-1">
        <div className="size-1.5 rounded-full bg-warm-accent" />
        <span className="text-xs font-medium text-charcoal">{currentAttendanceStreak}</span>
      </div>
      {/* Practice streak */}
      <div className="inline-flex items-center gap-1.5 rounded-full bg-cool-accent/12 px-2.5 py-1">
        <div className="size-1.5 rounded-full bg-cool-accent" />
        <span className="text-xs font-medium text-charcoal">{currentPracticeStreak}</span>
      </div>
    </div>
  );
}

interface StreakHeroProps {
  className?: string;
}

export function StreakHero({ className }: StreakHeroProps) {
  const { currentAttendanceStreak, currentPracticeStreak } = gamificationProfile;

  return (
    <div className={cn("grid grid-cols-2 gap-3", className)}>
      <StreakBadge type="attendance" variant="hero" />
      <StreakBadge type="practice" variant="hero" />
    </div>
  );
}

interface StreakSummaryProps {
  className?: string;
}

export function StreakSummary({ className }: StreakSummaryProps) {
  const {
    currentAttendanceStreak,
    bestAttendanceStreak,
    currentPracticeStreak,
    bestPracticeStreak,
  } = gamificationProfile;

  return (
    <div className={cn("grid grid-cols-2 gap-4", className)}>
      <div className="rounded-xl bg-warm-accent/10 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Calendar className="h-4 w-4 text-warm-accent" />
          <span className="text-xs font-medium uppercase tracking-wide text-charcoal/60">
            Asistencia
          </span>
        </div>
        <div className="flex items-baseline gap-1 mb-1">
          <span className="text-2xl font-semibold text-charcoal">
            {currentAttendanceStreak}
          </span>
          <span className="text-sm text-charcoal/50">dias</span>
        </div>
        <p className="text-xs text-charcoal/40">
          Mejor: {bestAttendanceStreak} dias
        </p>
      </div>

      <div className="rounded-xl bg-cool-accent/10 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Music className="h-4 w-4 text-cool-accent" />
          <span className="text-xs font-medium uppercase tracking-wide text-charcoal/60">
            Practica
          </span>
        </div>
        <div className="flex items-baseline gap-1 mb-1">
          <span className="text-2xl font-semibold text-charcoal">
            {currentPracticeStreak}
          </span>
          <span className="text-sm text-charcoal/50">dias</span>
        </div>
        <p className="text-xs text-charcoal/40">
          Mejor: {bestPracticeStreak} dias
        </p>
      </div>
    </div>
  );
}
