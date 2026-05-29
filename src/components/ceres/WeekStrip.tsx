export type DayStatus = "done" | "today" | "upcoming" | "rest";

export function WeekStrip({
  days,
}: {
  days: { day: string; status: DayStatus }[];
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      {days.map((d, i) => {
        const isToday = d.status === "today";
        const dot =
          d.status === "done"
            ? "bg-gold"
            : d.status === "today"
            ? "bg-olive"
            : d.status === "upcoming"
            ? "bg-olive/20"
            : "bg-charcoal/10";
        return (
          <div key={i} className="flex flex-1 flex-col items-center gap-2">
            <span
              className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                isToday ? "text-olive" : "text-charcoal/45"
              }`}
            >
              {d.day}
            </span>
            <span className={`size-2 rounded-full ${dot} ${isToday ? "ring-2 ring-olive/15 ring-offset-2 ring-offset-ivory" : ""}`} />
          </div>
        );
      })}
    </div>
  );
}