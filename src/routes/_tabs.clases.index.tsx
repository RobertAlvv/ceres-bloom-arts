import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ScreenHeader } from "@/components/ceres/Shell";
import { Chip } from "@/components/ceres/Chip";
import { PremiumCard } from "@/components/ceres/Card";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { ProgressRing } from "@/components/ceres/ProgressRing";
import {
  MapPin,
  Clock,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  Circle,
  Dot,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  attendanceLog,
  classes,
  nextLevel,
  pensum,
  sessionHistory,
  upcomingSessions,
  user,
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

const TABS = ["Mis clases", "Historial", "Pensum"] as const;
type Tab = (typeof TABS)[number];

function ClassesScreen() {
  const [tab, setTab] = useState<Tab>("Mis clases");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const t = params.get("tab");
    if (t === "pensum") setTab("Pensum");
    else if (t === "historial") setTab("Historial");
  }, []);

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
        {tab === "Historial" ? <HistorialPanel /> : null}
        {tab === "Pensum" ? <PensumPanel /> : null}
      </main>
    </>
  );
}

function MisClases() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const filteredSessions = selectedDate
    ? upcomingSessions.filter((s) => s.date === selectedDate)
    : upcomingSessions;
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
        <div className="mb-3">
          <MiniWeekCalendar selectedDate={selectedDate} onSelect={setSelectedDate} />
        </div>
        <PremiumCard className="space-y-3 bg-cream/30">
          {filteredSessions.length === 0 ? (
            <p className="py-4 text-center text-xs text-charcoal/55">
              Sin clases programadas este día.
            </p>
          ) : (
            filteredSessions.map((s, i) => (
            <div
              key={s.id}
              className={`flex items-center gap-4 ${
                i < filteredSessions.length - 1 ? "border-b border-olive/10 pb-3" : ""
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
            ))
          )}
        </PremiumCard>
      </section>
    </>
  );
}

function HistorialPanel() {
  const [summaryOpen, setSummaryOpen] = useState(true);
  const [filter, setFilter] = useState<"todas" | "asistidas" | "ausencias">("todas");

  const present = attendanceLog.filter((a) => a.status === "present").length;
  const pct = Math.round((present / attendanceLog.length) * 100);

  // Merge historial + attendance status by classTitle+date heuristic.
  const merged = sessionHistory.map((s) => {
    const match = attendanceLog.find(
      (a) => a.classTitle === s.classTitle && s.date.startsWith(a.date),
    );
    return { ...s, status: (match?.status ?? "present") as "present" | "absent" };
  });

  const visible = merged.filter((m) => {
    if (filter === "asistidas") return m.status === "present";
    if (filter === "ausencias") return m.status === "absent";
    return true;
  });

  const FILTERS: { id: typeof filter; label: string }[] = [
    { id: "todas", label: "Todas" },
    { id: "asistidas", label: "Solo asistidas" },
    { id: "ausencias", label: "Solo ausencias" },
  ];

  return (
    <>
      <PremiumCard className="bg-cream/30">
        <button
          onClick={() => setSummaryOpen((v) => !v)}
          className="flex w-full items-center justify-between"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
            Tu constancia del período
          </span>
          <span className="flex items-center gap-2">
            <span className="font-serif text-lg italic text-olive">{pct}%</span>
            <ChevronDown
              className={`size-4 text-olive/60 transition-transform ${summaryOpen ? "rotate-180" : ""}`}
              strokeWidth={1.5}
            />
          </span>
        </button>
        {summaryOpen ? (
          <div className="mt-4 space-y-4 border-t border-olive/10 pt-4">
            <div className="flex items-end gap-3">
              <span className="font-serif text-4xl italic text-olive">{pct}%</span>
              <span className="pb-1.5 text-xs text-charcoal/55">
                {present} de {attendanceLog.length} sesiones
              </span>
            </div>
            <div>
              <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-charcoal/55">
                Evolución semanal
              </p>
              <div className="flex h-20 items-stretch justify-between gap-2">
                {weeklyAttendanceTrend.map((w) => {
                  const h = Math.max(10, Math.round(w.pct * 100));
                  return (
                    <div key={w.week} className="flex flex-1 flex-col items-center justify-end gap-1.5">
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
            </div>
          </div>
        ) : null}
      </PremiumCard>

      <div className="-mx-1 flex gap-2 overflow-x-auto pt-2">
        {FILTERS.map((f) => {
          const active = f.id === filter;
          return (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                active ? "border-olive bg-olive text-ivory" : "border-olive/15 bg-ivory text-olive/70"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-2">
        {visible.length === 0 ? (
          <p className="px-1 py-6 text-center text-xs text-charcoal/55">
            Sin sesiones para este filtro.
          </p>
        ) : (
          visible.map((s) => {
            const absent = s.status === "absent";
            return (
              <PremiumCard key={s.id} className="bg-cream/30">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/55">
                      {s.date}
                    </p>
                    <p className="mt-1 font-serif text-lg italic font-semibold text-olive">
                      {s.classTitle}
                    </p>
                    <p
                      className={`mt-1 text-xs leading-relaxed text-charcoal/65 ${
                        absent ? "opacity-60" : ""
                      }`}
                    >
                      <span className="text-olive/70">Foco · </span>
                      {s.focus}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] ${
                        absent
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {absent ? "Ausente" : "Presente"}
                    </span>
                    {absent ? (
                      <p className="max-w-[140px] text-right text-[10px] italic leading-tight text-charcoal/55">
                        Pregunta a tu profesor por este tema
                      </p>
                    ) : null}
                  </div>
                </div>
              </PremiumCard>
            );
          })
        )}
      </div>
    </>
  );
}

function MiniWeekCalendar({
  selectedDate,
  onSelect,
}: {
  selectedDate: string | null;
  onSelect: (d: string | null) => void;
}) {
  const [weekOffset, setWeekOffset] = useState(0);
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    setToday(new Date());
  }, []);

  const labels = ["L", "M", "X", "J", "V", "S", "D"];
  const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const sessionDates = useMemo(() => new Set(upcomingSessions.map((s) => s.date)), []);

  const days = useMemo(() => {
    if (!today) return [];
    const monday = new Date(today);
    const offset = (today.getDay() + 6) % 7;
    monday.setDate(today.getDate() - offset + weekOffset * 7);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const dateStr = `${String(d.getDate()).padStart(2, "0")} ${months[d.getMonth()]}`;
      return {
        label: labels[i],
        num: d.getDate(),
        dateStr,
        hasClass: sessionDates.has(dateStr),
        isToday: d.toDateString() === today.toDateString(),
      };
    });
  }, [today, weekOffset, sessionDates]);

  return (
    <div className="rounded-2xl bg-cream/30 px-2 py-2 ring-1 ring-olive/8" style={{ maxHeight: 70 }}>
      <div className="flex items-center gap-1">
        <button
          onClick={() => setWeekOffset((o) => o - 1)}
          className="grid size-6 place-items-center rounded-full text-olive/60"
          aria-label="Semana anterior"
        >
          <ChevronLeft className="size-3.5" strokeWidth={1.5} />
        </button>
        <div className="flex flex-1 items-center justify-between">
          {days.map((d) => {
            const selected = selectedDate === d.dateStr;
            return (
              <button
                key={d.dateStr}
                onClick={() => (d.hasClass ? onSelect(selected ? null : d.dateStr) : null)}
                className="flex flex-1 flex-col items-center"
                disabled={!d.hasClass && !d.isToday}
              >
                <span className="text-[8px] font-semibold uppercase tracking-[0.1em] text-charcoal/45">
                  {d.label}
                </span>
                <span
                  className={`mt-0.5 grid size-6 place-items-center rounded-full text-[10px] font-medium ${
                    d.isToday
                      ? "bg-olive text-ivory"
                      : selected
                        ? "text-olive ring-1 ring-olive"
                        : d.hasClass
                          ? "text-olive"
                          : "text-charcoal/35"
                  }`}
                >
                  {d.num}
                </span>
                <span
                  className={`mt-0.5 size-1 rounded-full ${
                    d.hasClass ? "bg-gold" : "bg-transparent"
                  }`}
                />
              </button>
            );
          })}
        </div>
        <button
          onClick={() => setWeekOffset((o) => o + 1)}
          className="grid size-6 place-items-center rounded-full text-olive/60"
          aria-label="Semana siguiente"
        >
          <ChevronRight className="size-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}

// ===== Pensum panel (moved from Progreso) =====
function PensumPanel() {
  const SUB = ["Progreso", "Por estilo", "Camino"] as const;
  type Sub = (typeof SUB)[number];
  const [sub, setSub] = useState<Sub>("Progreso");
  return (
    <>
      <div className="flex gap-1 rounded-full bg-cream/40 p-1 ring-1 ring-olive/8">
        {SUB.map((s) => {
          const active = s === sub;
          return (
            <button
              key={s}
              onClick={() => setSub(s)}
              className={`flex-1 rounded-full py-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                active ? "bg-olive text-ivory" : "text-olive/70"
              }`}
            >
              {s}
            </button>
          );
        })}
      </div>
      <div className="space-y-6 pt-4">
        {sub === "Progreso" ? <ProgresoSub /> : null}
        {sub === "Por estilo" ? <PorEstiloSub /> : null}
        {sub === "Camino" ? <CaminoSub /> : null}
      </div>
    </>
  );
}

function ProgresoSub() {
  return (
    <>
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
          Disciplina · Nivel · Subnivel — sigue cada objetivo y descubre qué te falta para avanzar.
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
                  currentLvl.sublevels.map((s, idx) => (
                    <SublevelCard key={s.name} sublevel={s} defaultOpen={idx === 0} />
                  ))
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

function SublevelCard({
  sublevel,
  defaultOpen,
}: {
  sublevel: (typeof pensum)[number]["levels"][number]["sublevels"][number];
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const total = sublevel.objectives.length;
  const completed = sublevel.objectives.filter((o) => o.status === "done").length;
  return (
    <PremiumCard className="mb-3 space-y-3">
      <button onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">{sublevel.name}</p>
        <span className="flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
            {completed}/{total}
          </span>
          <ChevronDown
            className={`size-4 text-olive/60 transition-transform ${open ? "rotate-180" : ""}`}
            strokeWidth={1.5}
          />
        </span>
      </button>
      {open ? (
        <ul className="space-y-3 border-t border-olive/10 pt-3">
          {sublevel.objectives.map((o) => (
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
                  <>
                    <button className="mt-2 block rounded-full border border-olive/20 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-olive">
                      Registrar avance
                    </button>
                    <p className="mt-1.5 text-[10px] leading-relaxed text-charcoal/55">
                      Muéstrale este objetivo a tu profesor para que registre tu avance en clase.
                    </p>
                  </>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </PremiumCard>
  );
}

function PorEstiloSub() {
  return (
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
  );
}

function CaminoSub() {
  return (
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
