import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ScreenHeader } from "@/components/ceres/Shell";
import { Chip } from "@/components/ceres/Chip";
import { PremiumCard } from "@/components/ceres/Card";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { MapPin, Clock } from "lucide-react";
import {
  attendanceLog,
  classes,
  sessionHistory,
  upcomingSessions,
  weeklyAttendanceTrend,
} from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/clases/")({
  head: () => ({
    meta: [
      { title: "Clases — CERES Arts Company" },
      { name: "description", content: "Tus clases inscritas y horarios." },
    ],
  }),
  component: ClassesScreen,
});

const TABS = ["Mis clases", "Asistencia", "Historial"] as const;
type Tab = (typeof TABS)[number];

function ClassesScreen() {
  const [tab, setTab] = useState<Tab>("Mis clases");

  return (
    <>
      <ScreenHeader eyebrow="Tu pista" title="Sigue construyendo tu movimiento" />

      <div className="px-6 pt-2">
        <div className="flex gap-1 rounded-full bg-cream/60 p-1 ring-1 ring-olive/8">
          {TABS.map((t) => {
            const active = t === tab;
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 rounded-full py-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                  active ? "bg-olive text-ivory" : "text-olive/70"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <main className="space-y-4 px-6 pt-6">
        {tab === "Mis clases" ? <MisClases /> : null}
        {tab === "Asistencia" ? <AsistenciaPanel /> : null}
        {tab === "Historial" ? <HistorialPanel /> : null}
      </main>
    </>
  );
}

function MisClases() {
  return (
    <>
      {classes.map((c) => (
          <Link key={c.id} to="/clases/$id" params={{ id: c.id }} className="block transition-transform active:scale-[0.99]">
            <PremiumCard className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <Chip tone="gold">{c.discipline}</Chip>
                    {c.nextSession.toLowerCase().startsWith("hoy") ? (
                      <Chip tone="olive">Hoy en pista</Chip>
                    ) : null}
                  </div>
                  <h3 className="pt-2 font-serif text-2xl italic text-olive">{c.title}</h3>
                  <p className="text-xs text-charcoal/60">{c.teacher}</p>
                </div>
                <LaurelMark className="h-2.5 w-12 shrink-0 text-gold/40" />
              </div>
              <div className="flex items-center justify-between border-t border-olive/10 pt-4">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">Constancia</p>
                  <p className="mt-1 font-serif text-lg italic text-olive">{Math.round(c.attendance * 100)}%</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 border-t border-olive/10 pt-4">
                <Meta label="Horario" value={c.schedule} />
                <Meta label="Próxima sesión" value={c.nextSession} />
                <Meta label="Salón" value={c.studio} />
                <Meta label="Nivel" value={c.level} />
              </div>
            </PremiumCard>
          </Link>
      ))}

      <section className="pt-4">
        <SectionHeader eyebrow="Próximos encuentros" />
        <PremiumCard className="space-y-3 bg-cream/30">
          {upcomingSessions.map((s, i) => (
            <div
              key={s.id}
              className={`flex items-center gap-4 ${
                i < upcomingSessions.length - 1 ? "border-b border-olive/10 pb-3" : ""
              }`}
            >
              <div className="w-14 shrink-0 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  {s.day}
                </p>
                <p className="mt-0.5 font-serif text-base italic text-olive">{s.date}</p>
              </div>
              <div className="min-w-0 flex-1 border-l border-olive/10 pl-4">
                <p className="truncate font-serif text-base italic text-olive">{s.classTitle}</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3" strokeWidth={1.5} />
                    {s.studio}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3" strokeWidth={1.5} />
                    {s.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </PremiumCard>
      </section>
    </>
  );
}

function AsistenciaPanel() {
  const present = attendanceLog.filter((a) => a.status === "present").length;
  const pct = Math.round((present / attendanceLog.length) * 100);

  return (
    <>
      <PremiumCard className="bg-cream/30">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
          Tu constancia del período
        </p>
        <div className="mt-2 flex items-end gap-3">
          <span className="font-serif text-5xl italic text-olive">{pct}%</span>
          <span className="pb-2 text-xs text-charcoal/55">
            {present} de {attendanceLog.length} sesiones
          </span>
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ivory">
          <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${pct}%` }} />
        </div>
      </PremiumCard>

      <PremiumCard>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
          Evolución semanal
        </p>
        <div className="mt-4 flex h-28 items-stretch justify-between gap-2">
          {weeklyAttendanceTrend.map((w) => {
            const h = Math.max(8, Math.round(w.pct * 100));
            return (
              <div key={w.week} className="flex flex-1 flex-col items-center justify-end gap-2">
                <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-olive/70">
                  {Math.round(w.pct * 100)}%
                </span>
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-olive to-gold"
                  style={{ height: `${h}%` }}
                />
                <span className="text-[9px] uppercase tracking-[0.15em] text-charcoal/50">
                  {w.week}
                </span>
              </div>
            );
          })}
        </div>
      </PremiumCard>

      <div>
        <p className="px-1 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
          Sesión por sesión
        </p>
        <PremiumCard className="space-y-3 bg-cream/30">
          {attendanceLog.map((a, i) => (
            <div
              key={a.id}
              className={`flex items-center justify-between ${
                i < attendanceLog.length - 1 ? "border-b border-olive/10 pb-3" : ""
              }`}
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-olive">{a.classTitle}</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-charcoal/50">
                  {a.date}
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] ${
                  a.status === "present"
                    ? "bg-olive/10 text-olive"
                    : "bg-charcoal/8 text-charcoal/55"
                }`}
              >
                {a.status === "present" ? "Presente" : "Ausente"}
              </span>
            </div>
          ))}
        </PremiumCard>
      </div>
    </>
  );
}

function HistorialPanel() {
  return (
    <div>
      <p className="px-1 pb-3 text-sm leading-relaxed text-charcoal/65">
        Las sesiones que ya viviste — tema trabajado en cada una.
      </p>
      <div className="space-y-2">
        {sessionHistory.map((s) => (
          <PremiumCard key={s.id} className="bg-cream/30">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
              {s.date}
            </p>
            <p className="mt-1 font-serif text-lg italic text-olive">{s.classTitle}</p>
            <p className="mt-1 text-xs leading-relaxed text-charcoal/65">
              <span className="text-olive/70">Foco · </span>
              {s.focus}
            </p>
          </PremiumCard>
        ))}
      </div>
    </div>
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
