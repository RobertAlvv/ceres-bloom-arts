export function PlaceholderVisual({
  className = "",
  variant = "olive",
}: {
  className?: string;
  variant?: "olive" | "cream" | "gold";
}) {
  const variants = {
    olive:
      "bg-[radial-gradient(at_30%_30%,oklch(0.5_0.05_110)_0%,oklch(0.26_0.035_110)_70%)]",
    cream:
      "bg-[radial-gradient(at_30%_30%,oklch(0.97_0.01_85)_0%,oklch(0.88_0.02_85)_70%)]",
    gold:
      "bg-[radial-gradient(at_30%_30%,oklch(0.85_0.06_80)_0%,oklch(0.65_0.07_80)_70%)]",
  } as const;
  return (
    <div className={`relative overflow-hidden ${variants[variant]} ${className}`}>
      <div className="absolute inset-0 opacity-30 mix-blend-overlay paper-grain" />
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full text-ivory/15"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
      >
        <circle cx="50" cy="50" r="30" />
        <circle cx="50" cy="50" r="42" />
      </svg>
    </div>
  );
}