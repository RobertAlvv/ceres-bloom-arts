import { createFileRoute } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/ceres/Shell";
import { PremiumCard } from "@/components/ceres/Card";
import { ProgressRing } from "@/components/ceres/ProgressRing";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { classes, user } from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/progreso")({
  head: () => ({
    meta: [
      { title: "Progress — CERES Arts Company" },
      { name: "description", content: "Your seasonal practice and growth." },
    ],
  }),
  component: ProgressScreen,
});

function ProgressScreen() {
  return (
    <>
      <ScreenHeader eyebrow="Your Journey" title="Progress" />
      <main className="space-y-8 px-6 pt-4">
        <PremiumCard className="flex items-center gap-6 bg-cream/30">
          <ProgressRing value={user.attendance} size={96} stroke={8} />
          <div className="space-y-1">
            <p className="font-serif text-xl italic text-olive">Season I</p>
            <p className="text-xs leading-relaxed text-charcoal/60">21 of 25 sessions completed. {user.streak}-day streak.</p>
            <LaurelMark className="mt-2 h-2.5 w-12 text-gold/50" />
          </div>
        </PremiumCard>

        <section>
          <SectionHeader eyebrow="By discipline" />
          <div className="space-y-3">
            {classes.map((c) => (
              <PremiumCard key={c.id} className="bg-cream/30">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">{c.discipline}</p>
                    <p className="font-serif text-lg italic text-olive">{c.title}</p>
                  </div>
                  <span className="font-serif text-2xl italic text-olive">{Math.round(c.attendance * 100)}%</span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-ivory">
                  <div className="h-full rounded-full bg-gold" style={{ width: `${c.attendance * 100}%` }} />
                </div>
              </PremiumCard>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}