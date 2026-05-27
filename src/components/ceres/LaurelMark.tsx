export function LaurelMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    >
      <path d="M40 12 L20 12" />
      <path d="M40 12 L60 12" />
      <path d="M22 12 q4 -6 10 -6" />
      <path d="M28 12 q4 -5 10 -5" />
      <path d="M22 12 q4 6 10 6" />
      <path d="M28 12 q4 5 10 5" />
      <path d="M58 12 q-4 -6 -10 -6" />
      <path d="M52 12 q-4 -5 -10 -5" />
      <path d="M58 12 q-4 6 -10 6" />
      <path d="M52 12 q-4 5 -10 5" />
      <circle cx="40" cy="12" r="1.2" fill="currentColor" />
    </svg>
  );
}