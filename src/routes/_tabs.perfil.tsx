import { createFileRoute, Link } from "@tanstack/react-router";
import { Settings, Bell, ChevronRight, LogOut } from "lucide-react";
import { AvatarBadge } from "@/components/ceres/Avatar";
import { Chip } from "@/components/ceres/Chip";
import { PremiumCard } from "@/components/ceres/Card";
import { ProgressRing } from "@/components/ceres/ProgressRing";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { Timeline } from "@/components/ceres/Timeline";
import { achievements, badges, classes, nextLevel, timeline, user } from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/perfil")({
  head: () => ({
    meta: [
      { title: "Perfil — CERES Arts Company" },
      { name: "description", content: "Tu perfil de CERES, trayectoria y logros." },
    ],
  }),
  component: ProfileScreen,
});

function ProfileScreen() {
  return (
    <>
      <header className="flex items-center justify-between px-6 pb-2 pt-10">
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">Perfil de bailarín</span>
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
          <Chip>En la comunidad desde {user.joinedYear}</Chip>
        </div>
        <LaurelMark className="mx-auto mt-3 h-3 w-20 text-gold/50" />
      </section>
{/* 
      <section className="mt-8 grid grid-cols-3 gap-3 px-6">
        <Stat value={`${Math.round(user.attendance * 100)}%`} label="Tu constancia" />
        <Stat value={`${user.streak}`} label="Noches seguidas" />
        <Stat value={`${user.classesLeft}`} label="Horas en pista" />
      </section> */}

      <section className="mt-6 px-6">
        <SectionHeader eyebrow="Tu ritmo esta temporada" />
        <PremiumCard className="flex items-center gap-5 bg-cream/30">
          <ProgressRing value={user.attendance} size={80} stroke={7} />
          <div className="flex-1 space-y-1">
            <p className="font-serif text-xl italic text-olive">Vas en buen camino</p>
            <p className="text-xs leading-relaxed text-charcoal/60">Tu evolución refleja el trabajo de cada práctica. Sigue así, la pista te espera.</p>
          </div>
        </PremiumCard>
      </section>

      <section className="mt-10 px-6">
        <SectionHeader eyebrow="Tu identidad en pista" />
        <PremiumCard className="space-y-4 bg-cream/30">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Estilos que bailas</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {Array.from(new Set(classes.map((c) => c.discipline))).map((d) => (
                <Chip key={d} tone="ivory">{d}</Chip>
              ))}
            </div>
          </div>
          <div className="border-t border-olive/10 pt-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Tu siguiente nivel · {nextLevel.next}</p>
                <p className="font-serif text-lg italic text-olive">{nextLevel.current}</p>
              </div>
              <span className="font-serif text-base italic text-olive">{Math.round(nextLevel.progress * 100)}%</span>
            </div>
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-ivory">
              <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${nextLevel.progress * 100}%` }} />
            </div>
          </div>
        </PremiumCard>
      </section>
{/* 
      <section className="mt-10 px-6">
        <SectionHeader eyebrow="Insignias del camino" />
        <div className="grid grid-cols-3 gap-3">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`flex flex-col items-center rounded-2xl p-3 text-center ring-1 transition ${
                b.earned ? "bg-cream/40 ring-olive/8" : "bg-ivory ring-olive/8 opacity-55"
              }`}
            >
              <div
                className={`flex size-12 items-center justify-center rounded-full ${
                  b.earned ? "bg-gold/20 ring-1 ring-gold/30" : "bg-cream ring-1 ring-olive/10"
                }`}
              >
                <LaurelMark className={`h-2.5 w-8 ${b.earned ? "text-olive" : "text-charcoal/30"}`} />
              </div>
              <p className="mt-2 font-serif text-sm italic leading-tight text-olive">{b.name}</p>
              <p className="text-[9px] uppercase tracking-[0.18em] text-charcoal/45">{b.detail}</p>
            </div>
          ))}
        </div>
      </section> */}

      <section className="mt-10 px-6">
        <SectionHeader eyebrow="Momentos que celebras" />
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

      {/* <section className="mt-10 px-6">
        <SectionHeader eyebrow="Tu recorrido" />
        <PremiumCard className="bg-cream/20">
          <Timeline items={timeline.slice(0, 4)} />
        </PremiumCard>
      </section> */}

      <section className="mt-10 px-6">
        <SectionHeader eyebrow="Tu espacio personal" />
        <PremiumCard className="space-y-1 bg-cream/30 p-2">
          <RowAction icon={<Bell className="size-4" strokeWidth={1.5} />} label="Avisos de la comunidad" />
          <RowAction icon={<Settings className="size-4" strokeWidth={1.5} />} label="Mis preferencias" />
          <Link to="/" className="flex items-center justify-between rounded-2xl px-4 py-3 transition-colors hover:bg-ivory">
            <div className="flex items-center gap-3 text-charcoal/80">
              <LogOut className="size-4" strokeWidth={1.5} />
              <span className="text-sm">Cerrar sesión</span>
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
