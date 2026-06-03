import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Circle, Dot, Sparkles, Zap } from "lucide-react";
import { ScreenHeader } from "@/components/ceres/Shell";
import { PremiumCard } from "@/components/ceres/Card";
import { ProgressRing } from "@/components/ceres/ProgressRing";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { Chip } from "@/components/ceres/Chip";
import { classes, nextLevel, pensum, user } from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/progreso")({
  head: () => ({
    meta: [
      { title: "Progreso — CERES Arts Company" },
      { name: "description", content: "Tu pensum, objetivos y avance por estilo." },
    ],
  }),
  component: ProgressScreen,
});

function ProgressScreen() {
  return (
    <>
      <header className="flex items-center justify-between px-6 pb-2 pt-10">
        <Link
          to="/perfil"
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-olive/70"
        >
          <ArrowLeft className="size-3.5" strokeWidth={2} />
          Perfil
        </Link>
      </header>
      <ScreenHeader eyebrow="Tu evolución" title="Cada paso cuenta" />
      <main className="space-y-8 px-6 pt-2">
        <PremiumCard className="flex items-center gap-6 bg-cream/30">
          <ProgressRing value={user.attendance} size={96} stroke={8} />
          <div className="space-y-1">
            <p className="font-serif text-xl italic text-olive">El ritmo te acompaña</p>
            <p className="text-xs leading-relaxed text-charcoal/60">
              Has mantenido tu constancia en las últimas semanas. {user.streak} noches seguidas
              bailando.
            </p>
            <LaurelMark className="mt-2 h-2.5 w-12 text-gold/50" />
          </div>
        </PremiumCard>

        <section>
          <SectionHeader eyebrow="Tu pensum" />
          <p className="px-1 pb-3 text-xs leading-relaxed text-charcoal/60">
            Disciplina · Nivel · Subnivel — sigue cada objetivo y descubre qué te falta para
            avanzar.
          </p>
          <div className="space-y-5">
            {pensum.map((d) => {
              const currentLvl = d.levels.find((l) => l.current) ?? d.levels[0];
              return (
                <div key={d.discipline}>
                  <div className="mb-2 flex items-center justify-between px-1">
                    <p className="font-serif text-xl italic text-olive">{d.discipline}</p>
                    <Chip tone="gold">{currentLvl.name}</Chip>
                  </div>
                  {currentLvl.sublevels.length === 0 ? (
                    <PremiumCard className="text-xs text-charcoal/55">
                      Sin subniveles activos aún.
                    </PremiumCard>
                  ) : (
                    currentLvl.sublevels.map((s) => {
                      const total = s.objectives.length;
                      const completed = s.objectives.filter((o) => o.status === "done").length;
                      return (
                        <PremiumCard key={s.name} className="mb-3 space-y-3">
                          <div className="flex items-center justify-between">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                              {s.name}
                            </p>
                            <span className="text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
                              {completed}/{total}
                            </span>
                          </div>
                          <ul className="space-y-3">
                            {s.objectives.map((o) => (
                              <li key={o.text} className="flex items-start gap-3">
                                <span
                                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
                                    o.status === "done"
                                      ? "bg-olive text-ivory"
                                      : o.status === "in-progress"
                                        ? "bg-gold/30 text-olive"
                                        : "bg-cream text-charcoal/35 ring-1 ring-olive/10"
                                  }`}
                                >
                                  {o.status === "done" ? (
                                    <Check className="size-3" strokeWidth={3} />
                                  ) : o.status === "in-progress" ? (
                                    <Dot className="size-3.5" strokeWidth={3} />
                                  ) : (
                                    <Circle className="size-2" strokeWidth={2.5} />
                                  )}
                                </span>
                                <div className="min-w-0 flex-1">
                                  <p
                                    className={`text-sm ${
                                      o.status === "done"
                                        ? "text-olive"
                                        : o.status === "in-progress"
                                          ? "text-charcoal/80"
                                          : "text-charcoal/55"
                                    }`}
                                  >
                                    {o.text}
                                  </p>
                                  <span
                                    className={`mt-1 inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.18em] ${
                                      o.autoComplete ? "text-charcoal/45" : "text-gold"
                                    }`}
                                  >
                                    {o.autoComplete ? (
                                      <>
                                        <Zap className="size-2.5" strokeWidth={2.5} />
                                        Se completa con tu asistencia
                                      </>
                                    ) : (
                                      <>
                                        <Sparkles className="size-2.5" strokeWidth={2.5} />
                                        Requiere tu acción
                                      </>
                                    )}
                                  </span>
                                  {!o.autoComplete && o.status !== "done" ? (
                                    <button className="mt-2 block rounded-full border border-olive/20 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-olive">
                                      Registrar avance
                                    </button>
                                  ) : null}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </PremiumCard>
                      );
                    })
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <SectionHeader eyebrow="Tu camino continúa" />
          <PremiumCard className="space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                  Hoy bailas · {nextLevel.current}
                </p>
                <p className="font-serif text-2xl italic text-olive">→ {nextLevel.next}</p>
              </div>
              <span className="font-serif text-xl italic text-olive">
                {Math.round(nextLevel.progress * 100)}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-cream">
              <div
                className="h-full rounded-full bg-gold transition-all"
                style={{ width: `${nextLevel.progress * 100}%` }}
              />
            </div>
            <ul className="space-y-2 pt-1">
              {nextLevel.requirements.map((r) => (
                <li key={r.text} className="flex items-center gap-3">
                  <span
                    className={`flex size-5 items-center justify-center rounded-full ${
                      r.done ? "bg-olive text-ivory" : "bg-cream text-charcoal/40 ring-1 ring-olive/10"
                    }`}
                  >
                    {r.done ? (
                      <Check className="size-3" strokeWidth={2.5} />
                    ) : (
                      <Circle className="size-2" strokeWidth={2.5} />
                    )}
                  </span>
                  <span className={`text-sm ${r.done ? "text-olive" : "text-charcoal/65"}`}>
                    {r.text}
                  </span>
                </li>
              ))}
            </ul>
          </PremiumCard>
        </section>

        <section>
          <SectionHeader eyebrow="Avance por estilo" />
          <p className="px-1 pb-3 text-xs leading-relaxed text-charcoal/60">
            Tu constancia en cada disciplina — un complemento al pensum.
          </p>
          <div className="space-y-3">
            {classes.map((c) => (
              <PremiumCard key={c.id} className="bg-cream/30">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                      {c.discipline}
                    </p>
                    <p className="font-serif text-lg italic text-olive">{c.title}</p>
                  </div>
                  <span className="font-serif text-2xl italic text-olive">
                    {Math.round(c.attendance * 100)}%
                  </span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-ivory">
                  <div
                    className="h-full rounded-full bg-gold"
                    style={{ width: `${c.attendance * 100}%` }}
                  />
                </div>
              </PremiumCard>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}