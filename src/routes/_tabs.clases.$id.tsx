import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronLeft, Check, Play, FileText, Headphones, Sparkles, TrendingUp, ArrowUpRight, History } from "lucide-react";
import { useState } from "react";
import { OliveCard, PremiumCard } from "@/components/ceres/Card";
import { Chip } from "@/components/ceres/Chip";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { AttendanceDots } from "@/components/ceres/AttendanceDots";
import { JourneyContext } from "@/components/ceres/JourneyContext";
import {
  attendanceHistory,
  classes,
  classJourney,
  instructorEvolution,
  practiceForObjective,
} from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/clases/$id")({
  loader: ({ params }) => {
    const c = classes.find((x) => x.id === params.id);
    if (!c) throw notFound();
    return c;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Class"} — CERES` },
      { name: "description", content: loaderData?.description ?? "Detalle de la clase." },
    ],
  }),
  component: ClassDetail,
});

function ClassDetail() {
  const c = Route.useLoaderData();
  const history = attendanceHistory[c.id] ?? [];
  const journey = classJourney[c.id];
  const evolution = instructorEvolution[c.id];
  const practice = practiceForObjective[c.id];
  const [historyOpen, setHistoryOpen] = useState(false);

  return (
    <>
      <header className="flex items-center justify-between px-6 pb-2 pt-10">
        <Link to="/clases" className="flex size-10 items-center justify-center rounded-full bg-cream/60 text-olive ring-1 ring-olive/10">
          <ChevronLeft className="size-5" strokeWidth={1.5} />
        </Link>
        <LaurelMark className="h-3 w-16 text-gold/50" />
        <div className="size-10" />
      </header>

      <div className="space-y-2 px-6 pt-6 text-center">
        <Chip tone="gold">{c.discipline} · {c.level}</Chip>
        <h1 className="pt-3 font-serif text-4xl italic leading-tight text-olive">{c.title}</h1>
        <p className="text-sm text-charcoal/60">{c.teacher}</p>
      </div>

      <main className="mt-8 space-y-6 px-6">
        {/* ===== HÉROE · TU AVANCE EN ESTA CLASE ===== */}
        {journey ? (
          <JourneyContext
            eyebrow="Tu avance en esta clase"
            stageName={journey.stageName}
            stageProgress={journey.stageProgress}
            nextObjective={journey.nextObjective}
            recommendation={journey.recommendation}
          />
        ) : null}

        {/* ===== Próxima sesión — ahora secundaria, no protagonista ===== */}
        <OliveCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                Próxima sesión
              </p>
              <p className="mt-1 font-serif text-xl">{c.nextSession}</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-ivory/65">
                {c.studio}
              </p>
            </div>
            <button className="rounded-full bg-gold px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-olive">
              <Check className="-mt-px mr-1 inline size-3.5" strokeWidth={3} />
              Confirmar
            </button>
          </div>
        </OliveCard>

        {/* ===== ESTA CLASE IMPULSA TU AVANCE — conexión con el pensum ===== */}
        {journey ? (
          <section>
            <SectionHeader eyebrow="Esta clase impulsa tu avance" />
            <PremiumCard className="space-y-4 bg-cream/30">
              <div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Evidencia · ya lo lograste
                </p>
                <ul className="space-y-2">
                  {journey.completedInClass.map((o) => (
                    <li key={o} className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-olive text-ivory">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      <span className="text-sm leading-snug text-olive">{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-olive/10 pt-3">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Próximos · lo que vas a trabajar
                </p>
                <ul className="space-y-2">
                  {journey.upcomingInClass.map((o) => (
                    <li key={o} className="flex items-start gap-2.5">
                      <span className="mt-0.5 size-5 shrink-0 rounded-full bg-ivory ring-1 ring-olive/20" />
                      <span className="text-sm leading-snug text-charcoal/75">{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/clases"
                search={{ tab: "pensum" } as never}
                className="flex items-center justify-between rounded-2xl bg-ivory px-3 py-2.5 ring-1 ring-olive/10"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-olive">
                  Ver tu pensum completo
                </span>
                <ArrowUpRight className="size-3.5 text-olive" strokeWidth={2} />
              </Link>
            </PremiumCard>
          </section>
        ) : null}

        {/* ===== EVOLUCIÓN CON TU INSTRUCTOR ===== */}
        {evolution ? (
          <section>
            <SectionHeader eyebrow="Evolución con tu instructor" />
            <PremiumCard className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-olive/8 p-3 ring-1 ring-olive/15">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-olive">
                    Fortalezas
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {evolution.strengths.map((s) => (
                      <li key={s} className="flex items-center gap-1.5 text-xs text-olive">
                        <Check className="size-3 shrink-0" strokeWidth={2.5} />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-gold/10 p-3 ring-1 ring-gold/25">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                    A trabajar
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {evolution.opportunities.map((o) => (
                      <li key={o} className="flex items-center gap-1.5 text-xs text-charcoal/75">
                        <span className="size-1.5 shrink-0 rounded-full bg-gold" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                onClick={() => setHistoryOpen((v) => !v)}
                className="flex w-full items-center justify-between border-t border-olive/10 pt-3 text-left"
              >
                <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-olive">
                  <History className="size-3.5" strokeWidth={2} />
                  Observaciones anteriores
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
                  {evolution.history.length}
                </span>
              </button>
              {historyOpen ? (
                <ol className="space-y-3 border-l border-olive/12 pl-4">
                  {evolution.history.map((h, i) => (
                    <li key={i}>
                      <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                        {h.date}
                      </p>
                      <p className="mt-1 text-xs italic leading-snug text-olive">{h.note}</p>
                    </li>
                  ))}
                </ol>
              ) : null}
            </PremiumCard>
          </section>
        ) : null}

        {/* ===== CONTINÚA AVANZANDO — práctica ligada al objetivo ===== */}
        {practice ? (
          <section>
            <SectionHeader eyebrow="Continúa avanzando" />
            <PremiumCard className="bg-cream/30">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                Para completar
              </p>
              <p className="mt-1 font-serif text-base italic leading-snug text-olive">
                {practice.forObjective}
              </p>
              <div className="mt-3 space-y-1 border-t border-olive/10 pt-3">
                {practice.items.map((m) => (
                  <button
                    key={m.id}
                    className="flex w-full items-center gap-3 rounded-2xl px-2 py-2.5 text-left transition-colors hover:bg-ivory"
                  >
                    <span className="flex size-9 items-center justify-center rounded-full bg-ivory text-olive ring-1 ring-olive/10">
                      {m.kind === "video" ? (
                        <Play className="size-4" strokeWidth={1.5} />
                      ) : m.kind === "audio" ? (
                        <Headphones className="size-4" strokeWidth={1.5} />
                      ) : (
                        <FileText className="size-4" strokeWidth={1.5} />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm text-olive">{m.title}</p>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-gold">{m.kind}</p>
                    </div>
                    <ArrowUpRight className="size-3.5 text-olive/60" strokeWidth={2} />
                  </button>
                ))}
              </div>
            </PremiumCard>
          </section>
        ) : null}

        {/* ===== CONSTANCIA — secundaria ===== */}
        <section>
          <SectionHeader eyebrow="Tu constancia" />
          <PremiumCard className="flex items-center justify-between bg-cream/30">
            <div>
              <p className="font-serif text-2xl italic text-olive">{Math.round(c.attendance * 100)}%</p>
              <p className="mt-1 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-green-700">
                <TrendingUp className="size-3" strokeWidth={2} />
                +8% vs mes anterior
              </p>
            </div>
            <div className="text-right">
              <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-gold">Últimas 6 sesiones</p>
              <AttendanceDots history={history} />
            </div>
          </PremiumCard>
        </section>

        {/* ===== Qué trabajaremos hoy — descripción contextual ===== */}
        <section>
          <SectionHeader eyebrow="Qué trabajaremos hoy" />
          <PremiumCard>
            <p className="text-sm leading-relaxed text-charcoal/75">{c.description}</p>
          </PremiumCard>
        </section>

        <section>
          <SectionHeader eyebrow="Detalles" />
          <PremiumCard className="space-y-2 bg-cream/30">
            <Row label="Días" value={c.schedule} />
            <Row label="Salón" value={c.studio} />
            <Row label="Instructor" value={c.teacher} />
          </PremiumCard>
        </section>
      </main>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-olive/8 py-2 last:border-0">
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">{label}</span>
      <span className="font-serif text-base italic text-olive">{value}</span>
    </div>
  );
}
