import { user } from "@/lib/mock/data";

export function AvatarBadge({ size = 48 }: { size?: number }) {
  const initials = user.fullName
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("");
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <div
        className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-cream to-gold/30 font-serif italic text-olive outline outline-1 -outline-offset-1 outline-olive/10"
        style={{ fontSize: size * 0.4 }}
      >
        {initials}
      </div>
      <span className="absolute -bottom-0.5 -right-0.5 flex size-3.5 items-center justify-center rounded-full border-2 border-ivory bg-olive">
        <span className="size-1 rounded-full bg-gold" />
      </span>
    </div>
  );
}