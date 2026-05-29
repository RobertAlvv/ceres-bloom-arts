import { createFileRoute, Link } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/ceres/Shell";
import { Chip } from "@/components/ceres/Chip";
import { PremiumCard } from "@/components/ceres/Card";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { AttendanceDots } from "@/components/ceres/AttendanceDots";
import { attendanceHistory, classes } from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/clases/")({
  head: () => ({
    meta: [
      { title: "Clases — CERES Arts Company" },
      { name: "description", content: "Tus clases inscritas y horarios." },
    ],
  }),
  component: ClassesScreen,
});

function ClassesScreen() {
  return (
    <>
      <ScreenHeader eyebrow="Estudio" title="Tus Clases" />
      <div className="px-6 pb-2">
        <p className="text-sm leading-relaxed text-charcoal/65">
          Una temporada curada de práctica — barra, contemporáneo y trabajo de ensamble.
        </p>
      </div>
      <main className="space-y-4 px-6 pt-6">
        {classes.map((c) => (
          <Link key={c.id} to="/clases/$id" params={{ id: c.id }} className="block transition-transform active:scale-[0.99]">
            <PremiumCard className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <Chip tone="gold">{c.discipline}</Chip>
                    {c.nextSession.toLowerCase().startsWith("hoy") ? (
                      <Chip tone="olive">Hoy</Chip>
                    ) : null}
                  </div>
                  <h3 className="pt-2 font-serif text-2xl italic text-olive">{c.title}</h3>
                  <p className="text-xs text-charcoal/60">{c.teacher}</p>
                </div>
                <LaurelMark className="h-2.5 w-12 shrink-0 text-gold/40" />
              </div>
              <div className="flex items-center justify-between border-t border-olive/10 pt-4">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">Asistencia</p>
                  <p className="mt-1 font-serif text-lg italic text-olive">{Math.round(c.attendance * 100)}%</p>
                </div>
                <div className="text-right">
                  <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">Últimas 6</p>
                  <AttendanceDots history={attendanceHistory[c.id] ?? []} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 border-t border-olive/10 pt-4">
                <Meta label="Horario" value={c.schedule} />
                <Meta label="Próxima" value={c.nextSession} />
                <Meta label="Estudio" value={c.studio} />
                <Meta label="Nivel" value={c.level} />
              </div>
            </PremiumCard>
          </Link>
        ))}
      </main>
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">{label}</p>
      <p className="mt-0.5 text-sm text-olive">{value}</p>
    </div>
  );
}
