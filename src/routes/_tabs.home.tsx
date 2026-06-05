import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BookOpen, CreditCard, Image as ImageIcon, ChevronRight, Clock as ClockIcon } from "lucide-react";
import { AvatarBadge } from "@/components/ceres/Avatar";
import { OliveCard, PremiumCard } from "@/components/ceres/Card";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { Chip } from "@/components/ceres/Chip";
import { PlaceholderVisual } from "@/components/ceres/PlaceholderVisual";
import { Countdown } from "@/components/ceres/Countdown";
import { WeekStrip } from "@/components/ceres/WeekStrip";
import {
  classes,
  featuredEvent,
  getNextClassAt,
  paymentHistory,
  upcomingPayments,
  user,
  weekSummary,
} from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/home")({
  head: () => ({
    meta: [
      { title: "Inicio — CERES Arts Company" },
      { name: "description", content: "Tu compañero diario del estudio." },
    ],
  }),
  component: HomeScreen,
});

function HomeScreen() {
  const nextClass = classes[0];
  const nextAt = getNextClassAt();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Payment alert: prefer first vencido in history, fallback to first upcoming within 7 days.
  const overdue = paymentHistory.find((p) => p.status === "vencido");
  const urgent = upcomingPayments.find((p) => p.daysUntil <= 7);
  const paymentAlert = overdue
    ? {
        concept: overdue.concept,
        amount: overdue.amount,
        text: "vencido",
      }
    : urgent
      ? {
          concept: urgent.concept,
          amount: urgent.amount,
          text: `vence en ${urgent.daysUntil} días`,
        }
      : null;

  return (
    <>
      <header className="flex items-center justify-between px-6 pb-6 pt-12">
        <div className="space-y-1">
          <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-gold">{user.tier}</span>
          <h1 className="font-serif text-4xl italic text-olive">Hoy se baila, {user.name}</h1>
          <p className="pt-1 text-sm text-charcoal/65">Tu próximo paso en la pista te está esperando.</p>
        </div>
        <AvatarBadge size={52} />
      </header>

      <main className="space-y-4 px-6">

        {/* {alerts.length > 0 ? (
          <section className="space-y-2">
            <SectionHeader eyebrow="Avisos del estudio" />
            <div className="space-y-2">
              {alerts.map((a) => (
                <AlertBanner key={a.id} tone={a.tone} title={a.title} detail={a.detail} />
              ))}
            </div>
          </section>
        ) : null} */}

        <section>
          <Link to="/clases/$id" params={{ id: nextClass.id }} className="block transition-transform active:scale-[0.99]">
            <OliveCard>
              <div className="mb-8 flex items-start justify-between">
                <Chip tone="gold">Tu próxima sesión</Chip>
                <span suppressHydrationWarning className="text-sm font-medium text-ivory/90">
                  {mounted ? nextAt.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }) : "—"}
                </span>
              </div>
              <div className="mb-8 space-y-1">
                <h2 className="font-serif text-4xl leading-none tracking-tight">{nextClass.title}</h2>
                <p className="pt-2 text-sm text-ivory/75">{nextClass.studio} · {nextClass.teacher}</p>
              </div>
              <div className="mb-5 flex items-center justify-between text-ivory/75">
                <div className="text-[10px] uppercase tracking-[0.2em] text-gold/80">Empieza</div>
                <span suppressHydrationWarning>{mounted ? <Countdown to={nextAt} /> : null}</span>
              </div>
              <div className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold py-3 text-sm font-semibold uppercase tracking-[0.2em] text-olive transition-transform active:scale-[0.98]">
                Nos vemos en pista
              </div>
            </OliveCard>
          </Link>
        </section>

        {paymentAlert ? (
          <section>
            <Link to="/pagos" className="block transition-transform active:scale-[0.99]">
              <div className="flex items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4">
                <div className="grid size-10 shrink-0 place-items-center rounded-full bg-amber-100 text-amber-700">
                  <ClockIcon className="size-4" strokeWidth={1.75} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-amber-900">
                    <span className="font-semibold">{paymentAlert.concept}</span>{" "}
                    <span className="text-amber-800/80">· {paymentAlert.text} · DOP${paymentAlert.amount}</span>
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-900">
                  Ver pago <ChevronRight className="size-3" />
                </span>
              </div>
            </Link>
          </section>
        ) : null}

        <section>
          <SectionHeader eyebrow="Mantén el ritmo esta semana" />
          <PremiumCard className="bg-cream/30">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-serif text-lg italic text-olive">3 de 5 sesiones en pista</p>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">Buena racha</span>
            </div>
            <WeekStrip days={weekSummary} />
            <p className="mt-4 text-xs leading-relaxed text-charcoal/65">
              Tu constancia está dando resultados — cada práctica te acerca a tu siguiente nivel.
            </p>
          </PremiumCard>
        </section>

        {/* <section className="grid grid-cols-2 gap-4">
          <Link to="/progreso" className="block transition-transform active:scale-[0.99]">
            <PremiumCard className="flex h-full flex-col items-center justify-center bg-cream/40 text-center">
              <ProgressRing value={user.attendance} size={72} />
              <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">Constancia</span>
              <span className="mt-1 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-olive/70">
                Ver tu evolución <ChevronRight className="size-3" />
              </span>
            </PremiumCard>
          </Link>
          <PremiumCard className="flex flex-col justify-between bg-cream/40">
            <div>
              <span className="font-serif text-4xl italic text-olive">{user.classesLeft}</span>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">Sesiones por delante</p>
            </div>
            <div className="mt-4 space-y-2">
              <div className="h-1 w-full overflow-hidden rounded-full bg-ivory">
                <div className="h-full w-2/3 rounded-full bg-gold" />
              </div>
              <div className="flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-olive/70">
                <TrendingUp className="size-3" /> {user.streak} días en pista
              </div>
            </div>
          </PremiumCard>
        </section> */}

        <section>
          <SectionHeader eyebrow="Para tu agenda" action={{ label: "Ver todos" }} />
          <Link to="/eventos/$id" params={{ id: featuredEvent.id }} className="block transition-transform active:scale-[0.99]">
            <PremiumCard className="flex items-center gap-4">
              <PlaceholderVisual variant="cream" className="size-20 shrink-0 rounded-2xl" />
              <div className="flex-1">
                <h4 className="font-serif text-lg italic text-olive">{featuredEvent.title}</h4>
                <p className="mt-0.5 text-xs text-charcoal/60">{featuredEvent.date} · {featuredEvent.location}</p>
                <p className="mt-2 text-xs leading-relaxed text-charcoal/70">{featuredEvent.description}</p>
                <span className="mt-3 inline-flex items-center gap-1 border-b border-gold/40 pb-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive">
                  Reservar mi lugar
                  <ChevronRight className="size-3" />
                </span>
              </div>
            </PremiumCard>
          </Link>
        </section>

        {/* <section className="py-2 text-center">
          <p className="text-balance font-serif text-2xl italic leading-tight text-olive/80">
            &ldquo;{quote.text}&rdquo;
          </p>
          <LaurelMark className="mx-auto mt-5 h-3 w-16 text-gold/50" />
          <p className="mt-3 text-[10px] uppercase tracking-[0.28em] text-gold">— {quote.author}</p>
        </section> */}

        <section>
          <SectionHeader eyebrow="Acceso rápido" />
          <div className="grid grid-cols-3 gap-3">
            <QuickActionLink
              to="/clases"
              search={{ tab: "pensum" }}
              icon={<BookOpen className="size-5" strokeWidth={1.5} />}
              label="Mi pensum"
            />
            <QuickActionLink
              to="/pagos"
              icon={<CreditCard className="size-5" strokeWidth={1.5} />}
              label="Mis pagos"
            />
            <QuickAction
              icon={<ImageIcon className="size-5" strokeWidth={1.5} />}
              label="Galería"
            />
          </div>
        </section>

        {/* <section>
          <SectionHeader eyebrow="Tu paso a paso" />
          <div className="space-y-2">
            {[
              { t: "Participaste en la práctica social del viernes", w: "Ayer" },
              { t: "Completaste una nueva sesión de Bachata", w: "Hace 2 días" },
              { t: "Asististe a tu taller de Musicalidad", w: "Hace 4 días" },
              { t: "Mantienes una racha activa de asistencia", w: "Esta semana" },
            ].map((a) => (
              <div key={a.t} className="flex items-center justify-between rounded-2xl bg-cream/30 px-4 py-3 ring-1 ring-olive/5">
                <span className="text-sm text-charcoal/80">{a.t}</span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-charcoal/40">{a.w}</span>
              </div>
            ))}
          </div>
        </section> */}
      </main>
    </>
  );
}

function QuickAction({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="flex flex-col items-center gap-2 transition-transform active:scale-95">
      <div className="flex size-14 items-center justify-center rounded-2xl bg-cream/60 text-olive ring-1 ring-olive/8">{icon}</div>
      <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-charcoal/70">{label}</span>
    </button>
  );
}

function QuickActionLink({
  to,
  search,
  icon,
  label,
}: {
  to: string;
  search?: Record<string, string>;
  icon: React.ReactNode;
  label: string;
}) {
  const href = search
    ? `${to}?${new URLSearchParams(search).toString()}`
    : to;
  return (
    <Link
      to={href}
      className="flex flex-col items-center gap-2 transition-transform active:scale-95"
    >
      <div className="flex size-14 items-center justify-center rounded-2xl bg-cream/60 text-olive ring-1 ring-olive/8">
        {icon}
      </div>
      <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-charcoal/70">
        {label}
      </span>
    </Link>
  );
}
