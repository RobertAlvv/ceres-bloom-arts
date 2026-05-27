import { createFileRoute, Link } from "@tanstack/react-router";
import { Settings, Bell, ChevronRight, LogOut } from "lucide-react";
import { AvatarBadge } from "@/components/ceres/Avatar";
import { Chip } from "@/components/ceres/Chip";
import { PremiumCard } from "@/components/ceres/Card";
import { ProgressRing } from "@/components/ceres/ProgressRing";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { achievements, user } from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/perfil")({
  head: () => ({
    meta: [
      { title: "Profile — CERES Arts Company" },
      { name: "description", content: "Your CERES profile, journey and achievements." },
    ],
  }),
  component: ProfileScreen,
});

function ProfileScreen() {
  return (
    <>
      <header className="flex items-center justify-between px-6 pb-2 pt-10">
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">Profile</span>
        <button className="flex size-10 items-center justify-center rounded-full bg-cream/60 text-olive ring-1 ring-olive/10">
          <Settings className="size-4" strokeWidth={1.5} />
        </button>
      </header>

      <section className="px-6 pt-6 text-center">
        <div className="mx-auto inline-block">
          <AvatarBadge size={96} />
        </div>
        <h1 className="mt-5 font-serif text-3xl italic text-olive">{user.fullName}</h1>
        <p className="mt-1 text-sm text-charcoal/60">{user.discipline}</p>
        <div className="mt-3 flex items-center justify-center gap-2">
          <Chip tone="gold">{user.level}</Chip>
          <Chip>Member since {user.joinedYear}</Chip>
        </div>
        <LaurelMark className="mx-auto mt-6 h-3 w-20 text-gold/50" />
      </section>

      <section className="mt-8 grid grid-cols-3 gap-3 px-6">
        <Stat value={`${Math.round(user.attendance * 100)}%`} label="Attendance" />
        <Stat value={`${user.streak}`} label="Day streak" />
        <Stat value={`${user.classesLeft}`} label="Classes" />
      </section>

      <section className="mt-10 px-6">
        <SectionHeader eyebrow="Seasonal progress" />
        <PremiumCard className="flex items-center gap-5 bg-cream/30">
          <ProgressRing value={user.attendance} size={80} stroke={7} />
          <div className="flex-1 space-y-1">
            <p className="font-serif text-xl italic text-olive">On rhythm</p>
            <p className="text-xs leading-relaxed text-charcoal/60">You&rsquo;ve attended 21 of 25 seasonal sessions. Keep the cadence.</p>
          </div>
        </PremiumCard>
      </section>

      <section className="mt-10 px-6">
        <SectionHeader eyebrow="Achievements" />
        <div className="space-y-2">
          {achievements.map((a) => (
            <PremiumCard key={a.id} className="flex items-center gap-4 bg-cream/30">
              <div className="flex size-12 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/25">
                <LaurelMark className="h-2.5 w-8 text-olive" />
              </div>
              <div className="flex-1">
                <p className="font-serif text-lg italic text-olive">{a.title}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold">{a.year}</p>
              </div>
              <ChevronRight className="size-4 text-charcoal/30" />
            </PremiumCard>
          ))}
        </div>
      </section>

      <section className="mt-10 px-6">
        <SectionHeader eyebrow="Account" />
        <PremiumCard className="space-y-1 bg-cream/30 p-2">
          <RowAction icon={<Bell className="size-4" strokeWidth={1.5} />} label="Notifications" />
          <RowAction icon={<Settings className="size-4" strokeWidth={1.5} />} label="Preferences" />
          <Link to="/" className="flex items-center justify-between rounded-2xl px-4 py-3 transition-colors hover:bg-ivory">
            <div className="flex items-center gap-3 text-charcoal/80">
              <LogOut className="size-4" strokeWidth={1.5} />
              <span className="text-sm">Sign out</span>
            </div>
            <ChevronRight className="size-4 text-charcoal/30" />
          </Link>
        </PremiumCard>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-cream/40 p-4 text-center ring-1 ring-olive/8">
      <p className="font-serif text-2xl italic text-olive">{value}</p>
      <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-gold">{label}</p>
    </div>
  );
}

function RowAction({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="flex w-full items-center justify-between rounded-2xl px-4 py-3 transition-colors hover:bg-ivory">
      <div className="flex items-center gap-3 text-charcoal/80">
        {icon}
        <span className="text-sm">{label}</span>
      </div>
      <ChevronRight className="size-4 text-charcoal/30" />
    </button>
  );
}
