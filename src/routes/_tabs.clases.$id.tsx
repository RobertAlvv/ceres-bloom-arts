import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronLeft, Check, Play, FileText, Headphones, Quote } from "lucide-react";
import { OliveCard, PremiumCard } from "@/components/ceres/Card";
import { Chip } from "@/components/ceres/Chip";
import { ProgressRing } from "@/components/ceres/ProgressRing";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { AttendanceDots } from "@/components/ceres/AttendanceDots";
import { attendanceHistory, classes, classMaterials, teacherFeedback } from "@/lib/mock/data";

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
  const materials = classMaterials[c.id] ?? [];
  const feedback = teacherFeedback[c.id];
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
        <OliveCard>
          <div className="mb-6 flex items-start justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">Tu próxima sesión</p>
              <p className="mt-1 font-serif text-2xl">{c.nextSession}</p>
            </div>
            <ProgressRing value={c.attendance} size={64} />
          </div>
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold py-3 text-sm font-semibold uppercase tracking-[0.2em] text-olive">
            <Check className="size-4" />
            Nos vemos en pista
          </button>
        </OliveCard>

        <section>
          <SectionHeader eyebrow="Qué trabajaremos hoy" />
          <PremiumCard>
            <p className="text-sm leading-relaxed text-charcoal/75">{c.description}</p>
          </PremiumCard>
        </section>

        {feedback ? (
          <section>
            <SectionHeader eyebrow="Palabras de tu instructor" />
            <PremiumCard className="bg-cream/40">
              <Quote className="mb-3 size-4 text-gold" strokeWidth={1.5} />
              <p className="font-serif text-lg italic leading-snug text-olive">
                {feedback.note}
              </p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-gold">
                {feedback.author} · {feedback.date}
              </p>
            </PremiumCard>
          </section>
        ) : null}

        <section>
          <SectionHeader eyebrow="Tu constancia" />
          <PremiumCard className="flex items-center justify-between bg-cream/30">
            <div>
              <p className="font-serif text-2xl italic text-olive">{Math.round(c.attendance * 100)}%</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-gold">En lo que va de temporada</p>
            </div>
            <div className="text-right">
              <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-gold">Últimas 6 sesiones</p>
              <AttendanceDots history={history} />
            </div>
          </PremiumCard>
        </section>

        <section>
          <SectionHeader eyebrow="Foco de la clase" />
          <PremiumCard className="space-y-3">
            {c.objectives.map((o: string, i: number) => (
              <div key={o} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-gold/15 font-serif text-xs italic text-olive">
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed text-charcoal/80">{o}</p>
              </div>
            ))}
          </PremiumCard>
        </section>

        {materials.length > 0 ? (
          <section>
            <SectionHeader eyebrow="Para practicar en casa" />
            <PremiumCard className="space-y-1 bg-cream/30 p-2">
              {materials.map((m) => (
                <button
                  key={m.id}
                  className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors hover:bg-ivory"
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
                  <div className="flex-1">
                    <p className="text-sm text-olive">{m.title}</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gold">{m.kind}</p>
                  </div>
                </button>
              ))}
            </PremiumCard>
          </section>
        ) : null}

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
