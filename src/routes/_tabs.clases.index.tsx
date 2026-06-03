import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ScreenHeader } from "@/components/ceres/Shell";
import { Chip } from "@/components/ceres/Chip";
import { PremiumCard } from "@/components/ceres/Card";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { AttendanceDots } from "@/components/ceres/AttendanceDots";
import {
  attendanceHistory,
  attendanceLog,
  classes,
  sessionHistory,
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
                  {c.state ? (
                    <p className="pt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold/80">{c.state}</p>
                  ) : null}
                </div>
                <LaurelMark className="h-2.5 w-12 shrink-0 text-gold/40" />
              </div>
              <div className="flex items-center justify-between border-t border-olive/10 pt-4">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">Constancia</p>
                  <p className="mt-1 font-serif text-lg italic text-olive">{Math.round(c.attendance * 100)}%</p>
                </div>
                <div className="text-right">
                  <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">Últimas 6 sesiones</p>
                  <AttendanceDots history={attendanceHistory[c.id] ?? []} />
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
    </>
  );
}

function AsistenciaPanel() {
  const present = attendanceLog.filter((a) => a.status === "present").length;
  const pct = Math.round((present / attendanceLog.length) * 100);
  const max = Math.max(...weeklyAttendanceTrend.map((w) => w.pct));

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
        <div className="mt-4 flex h-24 items-end justify-between gap-2">
          {weeklyAttendanceTrend.map((w) => {
            const h = Math.round((w.pct / max) * 100);
            return (
              <div key={w.week} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-full w-full flex-col justify-end">
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-olive to-gold"
                    style={{ height: `${h}%` }}
                  />
                </div>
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
