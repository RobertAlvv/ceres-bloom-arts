export function SectionHeader({
  eyebrow,
  action,
}: {
  eyebrow: string;
  action?: { label: string; onClick?: () => void };
}) {
  return (
    <div className="mb-3 flex items-center justify-between px-1">
      <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
        {eyebrow}
      </h3>
      {action ? (
        <button
          onClick={action.onClick}
          className="text-[10px] font-semibold uppercase tracking-[0.18em] text-olive/70 underline-offset-4 hover:underline"
        >
          {action.label}
        </button>
      ) : null}
    </div>
  );
}