/**
 * Historial visual de asistencia — un punto por sesión, de más antigua a más reciente.
 */
export function AttendanceDots({
  history,
}: {
  history: ("present" | "absent" | "late")[];
}) {
  return (
    <div className="flex items-center gap-1.5">
      {history.map((h, i) => {
        const cls =
          h === "present"
            ? "bg-olive"
            : h === "late"
            ? "bg-gold"
            : "bg-charcoal/15";
        return <span key={i} className={`size-2 rounded-full ${cls}`} title={h} />;
      })}
    </div>
  );
}