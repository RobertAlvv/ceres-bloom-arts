import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ScreenHeader } from "@/components/ceres/Shell";
import { Chip } from "@/components/ceres/Chip";
import { PremiumCard } from "@/components/ceres/Card";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { JourneyContext } from "@/components/ceres/JourneyContext";
import {
  MapPin,
  Clock,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  Dot,
  Sparkles,
  TrendingUp,
  Flame,
  Award,
  BarChart3,
} from "lucide-react";
import { Lock } from "lucide-react";
import {
  attendanceLog,
  classes,
  classJourney,
  historyByMonth,
  historyInsights,
  pensumPrograms,
  sessionHistory,
  stageUnlockRequirements,
  upcomingSessions,
  weeklyRecommendation,
  weeklyAttendanceTrend,
} from "@/lib/mock/data";
import type { RoadmapStage } from "@/lib/mock/data";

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

  // Hoy en tu camino → próxima clase + journey asociado.
  const todayClass = classes.find((c) => c.nextSession.toLowerCase().startsWith("hoy")) ?? classes[0];
  const todayJourney = classJourney[todayClass.id];

  return (
    <>
      {/* ===== 1 · HOY EN TU CAMINO — hero unificado de progreso ===== */}
      <section className="space-y-2">
        <SectionHeader eyebrow="Hoy en tu camino" />
        <div className="rounded-[1.75rem] bg-gradient-to-br from-olive to-olive-deep p-5 text-ivory shadow-elevated">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
            Hoy · {todayClass.nextSession.replace(/^Hoy,?\s*/i, "")}
          </p>
          <h3 className="mt-1 font-serif text-2xl italic leading-tight">{todayClass.title}</h3>
          {todayJourney ? (
            <>
              <div className="mt-4 border-t border-ivory/15 pt-3">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Trabajarás
                </p>
                <p className="mt-1 text-sm leading-snug">{todayJourney.nextObjective}</p>
              </div>
              <div className="mt-3 border-t border-ivory/15 pt-3">
                <div className="mb-1 flex items-baseline justify-between">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                    {todayJourney.stageName}
                  </span>
                  <span className="font-serif text-sm italic text-ivory">
                    {Math.round(todayJourney.stageProgress * 100)}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-ivory/15">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-gold to-ivory"
                    style={{ width: `${todayJourney.stageProgress * 100}%` }}
                  />
                </div>
                <p className="mt-2 text-[11px] italic text-ivory/75">
                  Te faltan {todayJourney.upcomingInClass.length} objetivos para completar {todayJourney.stageName.split(" ")[0]}.
                </p>
              </div>
            </>
          ) : null}
          <Link
            to="/clases/$id"
            params={{ id: todayClass.id }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gold py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-olive"
          >
            Ver tu camino en esta clase
          </Link>
        </div>
      </section>

      {/* ===== 2 · RECOMENDACIÓN DE LA SEMANA ===== */}
      <section className="pt-2">
        <SectionHeader eyebrow="Recomendación de esta semana" />
        <PremiumCard className="flex items-start gap-3 bg-gold/8 ring-1 ring-gold/25">
          <Sparkles className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={2} />
          <p className="text-sm leading-relaxed text-olive">{weeklyRecommendation.body}</p>
        </PremiumCard>
      </section>

      {/* ===== 3 · TUS CLASES — cards reestructuradas ===== */}
      <section className="pt-2">
        <SectionHeader eyebrow="Tus clases" />
        <div className="space-y-3">
          {classes.map((c) => {
            const j = classJourney[c.id];
            const isToday = c.nextSession.toLowerCase().startsWith("hoy");
            return (
              <Link
                key={c.id}
                to="/clases/$id"
                params={{ id: c.id }}
                className="block transition-transform active:scale-[0.99]"
              >
                <PremiumCard className="space-y-3">
                  {/* Primario · qué clase + cuándo */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Chip tone="gold">{c.discipline}</Chip>
                        {isToday ? <Chip tone="olive">Hoy en pista</Chip> : null}
                      </div>
                      <h3 className="mt-2 font-serif text-xl italic leading-tight text-olive">
                        {c.title}
                      </h3>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-charcoal/55">
                        {c.nextSession}
                      </p>
                    </div>
                  </div>

                  {/* Primario · cómo impacta tu progreso */}
                  {j ? (
                    <div className="space-y-2 rounded-2xl bg-cream/40 p-3 ring-1 ring-olive/8">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                          {j.stageName}
                        </span>
                        <span className="font-serif text-sm italic text-olive">
                          {Math.round(j.stageProgress * 100)}%
                        </span>
                      </div>
                      <div className="h-1 w-full overflow-hidden rounded-full bg-ivory">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-olive to-gold"
                          style={{ width: `${j.stageProgress * 100}%` }}
                        />
                      </div>
                      <p className="text-[11px] leading-snug text-olive/80">
                        <span className="font-semibold uppercase tracking-[0.15em] text-gold">
                          Próximo ·
                        </span>{" "}
                        {j.nextObjective}
                      </p>
                    </div>
                  ) : null}

                  {/* Secundario · contexto operativo */}
                  <div className="flex items-center justify-between border-t border-olive/8 pt-3 text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
                    <span>{c.teacher}</span>
                    <span>{c.studio}</span>
                    <span>{Math.round(c.attendance * 100)}% constancia</span>
                  </div>
                </PremiumCard>
              </Link>
            );
          })}
        </div>
      </section>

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
  const [filter, setFilter] = useState<"todas" | "asistidas" | "ausencias">("todas");

  const present = attendanceLog.filter((a) => a.status === "present").length;
  const pct = Math.round((present / attendanceLog.length) * 100);
  const prevMonth = historyByMonth[1]?.pct ?? pct / 100;
  const delta = Math.round((pct - prevMonth * 100));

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

  // Agrupar sesiones visibles por mes (extrae "mes" del campo date).
  const grouped = visible.reduce<Record<string, typeof visible>>((acc, s) => {
    const month = (s.date.split(",")[0] || s.date).replace(/^\d+\s+/, "");
    const key = month.charAt(0).toUpperCase() + month.slice(1);
    (acc[key] ??= []).push(s);
    return acc;
  }, {});

  const avg = Math.round((weeklyAttendanceTrend.reduce((a, w) => a + w.pct, 0) / weeklyAttendanceTrend.length) * 100);

  const insightIcon = (kind: string) => {
    if (kind === "growth") return <TrendingUp className="size-3.5 text-gold" strokeWidth={2} />;
    if (kind === "streak") return <Flame className="size-3.5 text-gold" strokeWidth={2} />;
    if (kind === "best") return <Award className="size-3.5 text-gold" strokeWidth={2} />;
    return <BarChart3 className="size-3.5 text-gold" strokeWidth={2} />;
  };

  return (
    <>
      {/* ===== 1 · CONSTANCIA CON TENDENCIA Y COMPARATIVA ===== */}
      <PremiumCard className="space-y-4 bg-gradient-to-br from-ivory to-cream/40">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
              Tu constancia · {historyByMonth[0]?.month}
            </p>
            <p className="mt-1 font-serif text-4xl italic text-olive">{pct}%</p>
            <p className="mt-0.5 text-[11px] text-charcoal/60">
              {present} de {attendanceLog.length} sesiones
            </p>
          </div>
          <div className="text-right">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${
                delta >= 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
              }`}
            >
              <TrendingUp className="size-3" strokeWidth={2} />
              {delta >= 0 ? "+" : ""}
              {delta}% vs mes anterior
            </span>
            <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
              Promedio · {avg}%
            </p>
          </div>
        </div>

        <div>
          <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-charcoal/55">
            Evolución semanal · línea = promedio
          </p>
          <div className="relative flex h-20 items-stretch justify-between gap-2">
            {/* línea de promedio */}
            <div
              className="pointer-events-none absolute inset-x-0 border-t border-dashed border-gold/60"
              style={{ bottom: `${avg}%` }}
            />
            {weeklyAttendanceTrend.map((w) => {
              const h = Math.max(10, Math.round(w.pct * 100));
              const aboveAvg = w.pct * 100 >= avg;
              return (
                <div key={w.week} className="relative flex flex-1 flex-col items-center justify-end gap-1.5">
                  <div
                    className={`w-full rounded-t-md ${
                      aboveAvg ? "bg-gradient-to-t from-olive to-gold" : "bg-olive/30"
                    }`}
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
      </PremiumCard>

      {/* ===== 2 · INSIGHTS AUTOMÁTICOS ===== */}
      <section className="pt-2">
        <SectionHeader eyebrow="Lo que dice tu camino" />
        <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-1">
          {historyInsights.map((ins) => (
            <div
              key={ins.id}
              className="w-[78%] shrink-0 rounded-[1.25rem] bg-cream/40 p-4 ring-1 ring-olive/10"
            >
              <div className="flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded-full bg-gold/15 ring-1 ring-gold/25">
                  {insightIcon(ins.kind)}
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-gold">
                  {ins.kind === "growth"
                    ? "Crecimiento"
                    : ins.kind === "streak"
                      ? "Racha"
                      : ins.kind === "best"
                        ? "Tu fuerte"
                        : "Comparativa"}
                </span>
              </div>
              <p className="mt-3 font-serif text-base italic leading-snug text-olive">
                {ins.headline}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-charcoal/65">{ins.detail}</p>
            </div>
          ))}
        </div>
      </section>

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

      {/* ===== 3 · HISTORIAL AGRUPADO POR MES ===== */}
      <div className="space-y-5 pt-2">
        {Object.keys(grouped).length === 0 ? (
          <p className="px-1 py-6 text-center text-xs text-charcoal/55">
            Sin sesiones para este filtro.
          </p>
        ) : (
          Object.entries(grouped).map(([month, items]) => {
            const monthMeta = historyByMonth.find((m) => m.month.startsWith(month));
            return (
              <div key={month}>
                <div className="mb-2 flex items-baseline justify-between px-1">
                  <h4 className="font-serif text-base italic text-olive">{month}</h4>
                  {monthMeta ? (
                    <span className="text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
                      {Math.round(monthMeta.pct * 100)}% · {monthMeta.sessions} sesiones
                    </span>
                  ) : null}
                </div>
                <div className="space-y-2">
                  {items.map((s) => {
                    const absent = s.status === "absent";
                    return (
                      <PremiumCard key={s.id} className="bg-cream/30">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/55">
                              {s.date}
                            </p>
                            <p className="mt-1 font-serif text-base italic text-olive">
                              {s.classTitle}
                            </p>
                            <p
                              className={`mt-1 text-[11px] leading-relaxed text-charcoal/65 ${
                                absent ? "opacity-60" : ""
                              }`}
                            >
                              <span className="text-olive/70">Evidencia · </span>
                              {s.focus}
                            </p>
                          </div>
                          <div className="flex flex-col items-end gap-1.5">
                            <span
                              className={`rounded-full px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] ${
                                absent ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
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
                  })}
                </div>
              </div>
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
  const enrolled = pensumPrograms.filter((p) => p.enrolled);
  const [programId, setProgramId] = useState(enrolled[0]?.id ?? "");
  const program = enrolled.find((p) => p.id === programId) ?? enrolled[0];
  if (!program) return null;
  const currentStage =
    program.stages.find((s) => s.id === program.currentStageId) ??
    program.stages.find((s) => s.state === "current");

  return (
    <div className="space-y-6">
      {/* 1 · Resumen del estudiante */}
      <PremiumCard className="space-y-4 bg-gradient-to-br from-ivory to-cream/40">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
              Etapa actual
            </p>
            <h3 className="mt-1 font-serif text-2xl italic leading-tight text-olive">
              {currentStage?.name ?? "—"}
            </h3>
            <p className="mt-0.5 text-xs text-charcoal/60">{currentStage?.subtitle}</p>
          </div>
          <LaurelMark className="h-2.5 w-12 shrink-0 text-gold/40" />
        </div>

        <div>
          <div className="mb-1.5 flex items-baseline justify-between">
            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-charcoal/55">
              Progreso global
            </span>
            <span className="font-serif text-base italic text-olive">
              {Math.round(program.globalProgress * 100)}%
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-cream">
            <div
              className="h-full rounded-full bg-gradient-to-r from-olive to-gold transition-all"
              style={{ width: `${program.globalProgress * 100}%` }}
            />
          </div>
        </div>

        <div className="border-t border-olive/10 pt-3">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
            Próximo objetivo
          </p>
          <p className="mt-1 text-sm leading-snug text-olive">{program.nextObjective}</p>
        </div>
      </PremiumCard>

      {/* 2 · Selector de programa (sólo si hay más de uno) */}
      {enrolled.length > 1 ? (
        <div className="-mx-1 flex gap-2 overflow-x-auto">
          {enrolled.map((p) => {
            const active = p.id === program.id;
            return (
              <button
                key={p.id}
                onClick={() => setProgramId(p.id)}
                className={`shrink-0 rounded-full border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                  active
                    ? "border-olive bg-olive text-ivory"
                    : "border-olive/15 bg-ivory text-olive/70"
                }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* 3 · Roadmap vertical */}
      <section>
        <SectionHeader eyebrow="Tu recorrido" />
        <p className="px-1 pb-3 text-xs leading-relaxed text-charcoal/60">
          {program.name} · {program.tagline}
        </p>
        <div className="relative">
          {/* Línea vertical conectora */}
          <div className="pointer-events-none absolute bottom-2 left-[15px] top-2 w-px bg-gradient-to-b from-olive/30 via-gold/30 to-olive/10" />
          <div className="space-y-4">
            {program.stages.map((stage) => (
              <StageCard key={stage.id} stage={stage} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function StageCard({ stage }: { stage: RoadmapStage }) {
  const [open, setOpen] = useState(stage.state === "current");

  const dot =
    stage.state === "completed" ? (
      <span className="grid size-8 place-items-center rounded-full bg-olive text-ivory ring-4 ring-ivory">
        <Check className="size-4" strokeWidth={3} />
      </span>
    ) : stage.state === "current" ? (
      <span className="grid size-8 place-items-center rounded-full bg-gold text-olive ring-4 ring-ivory">
        <span className="font-serif text-sm italic">{stage.index}</span>
      </span>
    ) : (
      <span className="grid size-8 place-items-center rounded-full bg-cream text-charcoal/45 ring-4 ring-ivory ring-1 ring-olive/15">
        <Lock className="size-3.5" strokeWidth={2} />
      </span>
    );

  const cardTone =
    stage.state === "current"
      ? "bg-ivory ring-2 ring-gold/50 shadow-elevated"
      : stage.state === "completed"
        ? "bg-cream/40"
        : "bg-ivory/60";

  const titleTone =
    stage.state === "future" ? "text-charcoal/55" : "text-olive";

  return (
    <div className="relative flex gap-4">
      <div className="relative z-10 pt-3">{dot}</div>
      <div className="min-w-0 flex-1">
        <button
          onClick={() => setOpen((v) => !v)}
          className={`w-full rounded-[1.5rem] p-4 text-left transition-all ${cardTone}`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-gold">
                Nivel {stage.index} · {stage.duration}
              </p>
              <h4 className={`mt-1 font-serif text-lg italic leading-tight ${titleTone}`}>
                {stage.name}
              </h4>
              <p className="mt-0.5 text-xs text-charcoal/60">{stage.subtitle}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {stage.state === "current" ? (
                <span className="font-serif text-sm italic text-olive">
                  {Math.round(stage.progress * 100)}%
                </span>
              ) : null}
              <ChevronDown
                className={`size-4 text-olive/60 transition-transform ${open ? "rotate-180" : ""}`}
                strokeWidth={1.5}
              />
            </div>
          </div>

          {stage.state === "current" ? (
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-cream">
              <div
                className="h-full rounded-full bg-gradient-to-r from-olive to-gold"
                style={{ width: `${stage.progress * 100}%` }}
              />
            </div>
          ) : null}
        </button>

        {open ? (
          <div className="mt-2 rounded-[1.25rem] bg-ivory/80 p-4 ring-1 ring-olive/8">
            {stage.state === "completed" && stage.summary ? (
              <p className="mb-3 text-xs italic leading-relaxed text-charcoal/70">
                {stage.summary}
              </p>
            ) : (
              <p className="mb-3 text-[11px] uppercase tracking-[0.18em] text-charcoal/55">
                {stage.content}
              </p>
            )}

            <ul className="space-y-2.5">
              {stage.objectives.map((o) => (
                <ObjectiveRow key={o.text} objective={o} stageState={stage.state} />
              ))}
            </ul>

            {stage.state === "future" && stageUnlockRequirements[stage.id] ? (
              <div className="mt-4 rounded-2xl bg-cream/50 p-3 ring-1 ring-olive/10">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Para desbloquear
                </p>
                <ul className="mt-2 space-y-1.5">
                  {stageUnlockRequirements[stage.id].map((r) => (
                    <li key={r.text} className="flex items-start gap-2">
                      <span
                        className={`mt-0.5 grid size-4 shrink-0 place-items-center rounded-full ${
                          r.done ? "bg-olive text-ivory" : "bg-ivory ring-1 ring-olive/20"
                        }`}
                      >
                        {r.done ? <Check className="size-2.5" strokeWidth={3} /> : null}
                      </span>
                      <span className={`text-[11px] leading-snug ${r.done ? "text-olive" : "text-charcoal/65"}`}>
                        {r.text}
                      </span>
                    </li>
                  ))}
                </ul>
                <button className="mt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive/70 underline-offset-4 hover:underline">
                  Ver requisitos completos
                </button>
              </div>
            ) : null}

            {stage.state === "current" ? (
              <div className="mt-4 flex items-center justify-between border-t border-olive/10 pt-3">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Acción
                </span>
                <button className="inline-flex items-center gap-1.5 rounded-full bg-olive px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory">
                  Registrar avance
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function ObjectiveRow({
  objective,
  stageState,
}: {
  objective: { text: string; status: "done" | "in-progress" | "action" | "locked" };
  stageState: RoadmapStage["state"];
}) {
  const iconWrap = (() => {
    switch (objective.status) {
      case "done":
        return (
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-olive text-ivory">
            <Check className="size-3" strokeWidth={3} />
          </span>
        );
      case "in-progress":
        return (
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-gold/30 text-olive">
            <Dot className="size-3.5" strokeWidth={3} />
          </span>
        );
      case "action":
        return (
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/40">
            <Sparkles className="size-2.5" strokeWidth={2.5} />
          </span>
        );
      case "locked":
      default:
        return (
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-cream text-charcoal/35 ring-1 ring-olive/10">
            <Lock className="size-2.5" strokeWidth={2} />
          </span>
        );
    }
  })();

  const textTone =
    objective.status === "done"
      ? "text-olive"
      : objective.status === "in-progress"
        ? "text-charcoal/80"
        : objective.status === "action"
          ? "text-olive"
          : "text-charcoal/50";

  return (
    <li className="flex items-start gap-3">
      <div className="pt-0.5">{iconWrap}</div>
      <div className="min-w-0 flex-1">
        <p className={`text-sm leading-snug ${textTone}`}>{objective.text}</p>
        {objective.status === "action" && stageState === "current" ? (
          <button className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-olive/20 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-olive">
            <Sparkles className="size-2.5" strokeWidth={2.5} />
            Mostrar al profesor
          </button>
        ) : null}
      </div>
    </li>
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
