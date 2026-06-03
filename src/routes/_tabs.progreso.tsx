import { createFileRoute } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/ceres/Shell";
import { PremiumCard } from "@/components/ceres/Card";
import { ProgressRing } from "@/components/ceres/ProgressRing";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { Timeline } from "@/components/ceres/Timeline";
import { Check, Circle, Dot } from "lucide-react";
import { classes, nextLevel, objectivesByClass, teacherFeedback, timeline, user } from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/progreso")({
  head: () => ({
    meta: [
      { title: "Progreso — CERES Arts Company" },
      { name: "description", content: "Tu práctica y crecimiento de temporada." },
    ],
  }),
  component: ProgressScreen,
});

function ProgressScreen() {
  const allObjectives = Object.values(objectivesByClass).flat();
  const done = allObjectives.filter((o) => o.status === "done").length;
  const pending = allObjectives.length - done;
  const recentFeedback = Object.entries(teacherFeedback).slice(0, 2);

  return (
    <>
      <ScreenHeader eyebrow="Tu evolución" title="Cada paso cuenta" />
      <main className="space-y-8 px-6 pt-4">
        <PremiumCard className="flex items-center gap-6 bg-cream/30">
          <ProgressRing value={user.attendance} size={96} stroke={8} />
          <div className="space-y-1">
            <p className="font-serif text-xl italic text-olive">El ritmo te acompaña</p>
            <p className="text-xs leading-relaxed text-charcoal/60">Has mantenido tu constancia en las últimas semanas. {user.streak} noches seguidas bailando.</p>
            <LaurelMark className="mt-2 h-2.5 w-12 text-gold/50" />
          </div>
        </PremiumCard>

        <section>
          <SectionHeader eyebrow="Tu camino continúa" />
          <PremiumCard className="space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Hoy bailas · {nextLevel.current}</p>
                <p className="font-serif text-2xl italic text-olive">→ {nextLevel.next}</p>
              </div>
              <span className="font-serif text-xl italic text-olive">{Math.round(nextLevel.progress * 100)}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-cream">
              <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${nextLevel.progress * 100}%` }} />
            </div>
            <ul className="space-y-2 pt-1">
              {nextLevel.requirements.map((r) => (
                <li key={r.text} className="flex items-center gap-3">
                  <span className={`flex size-5 items-center justify-center rounded-full ${r.done ? "bg-olive text-ivory" : "bg-cream text-charcoal/40 ring-1 ring-olive/10"}`}>
                    {r.done ? <Check className="size-3" strokeWidth={2.5} /> : <Circle className="size-2" strokeWidth={2.5} />}
                  </span>
                  <span className={`text-sm ${r.done ? "text-olive" : "text-charcoal/65"}`}>{r.text}</span>
                </li>
              ))}
            </ul>
          </PremiumCard>
        </section>

        {/* <section className="grid grid-cols-2 gap-3">
          <PremiumCard className="bg-cream/30 text-center">
            <p className="font-serif text-4xl italic text-olive">{done}</p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">Logros conseguidos</p>
          </PremiumCard>
          <PremiumCard className="bg-cream/30 text-center">
            <p className="font-serif text-4xl italic text-olive">{pending}</p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">Por trabajar</p>
          // </PremiumCard> */}
        {/* </section> */}

        <section>
          <SectionHeader eyebrow="Tu trabajo por estilo" />
          <div className="space-y-3">
            {classes.map((c) => (
              <PremiumCard key={c.id} className="bg-cream/30">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">{c.discipline}</p>
                    <p className="font-serif text-lg italic text-olive">{c.title}</p>
                  </div>
                  <span className="font-serif text-2xl italic text-olive">{Math.round(c.attendance * 100)}%</span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-ivory">
                  <div className="h-full rounded-full bg-gold" style={{ width: `${c.attendance * 100}%` }} />
                </div>
                <ul className="mt-4 space-y-1.5">
                  {(objectivesByClass[c.id] ?? []).map((o) => (
                    <li key={o.text} className="flex items-start gap-2 text-xs">
                      <span
                        className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full ${
                          o.status === "done"
                            ? "bg-olive text-ivory"
                            : o.status === "in-progress"
                            ? "bg-gold/30 text-olive"
                            : "bg-cream text-charcoal/35 ring-1 ring-olive/10"
                        }`}
                      >
                        {o.status === "done" ? (
                          <Check className="size-2.5" strokeWidth={3} />
                        ) : o.status === "in-progress" ? (
                          <Dot className="size-3" strokeWidth={3} />
                        ) : null}
                      </span>
                      <span
                        className={
                          o.status === "done"
                            ? "text-olive"
                            : o.status === "in-progress"
                            ? "text-charcoal/75"
                            : "text-charcoal/45"
                        }
                      >
                        {o.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </PremiumCard>
            ))}
          </div>
        </section>

        {/* {recentFeedback.length > 0 ? (
          <section>
            <SectionHeader eyebrow="Palabras de tu instructor" />
            <div className="space-y-2">
              {recentFeedback.map(([id, f]) => (
                <PremiumCard key={id} className="bg-cream/30">
                  <p className="font-serif text-base italic leading-snug text-olive">"{f.note}"</p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-gold">{f.author} · {f.date}</p>
                </PremiumCard>
              ))}
            </div>
          </section>
        ) : null} */}

        {/* <section>
          <SectionHeader eyebrow="Tu historia en la pista" />
          <PremiumCard className="bg-cream/20">
            <Timeline items={timeline} />
          </PremiumCard>
        </section> */}
      </main>
    </>
  );
}