import { createFileRoute } from "@tanstack/react-router";
import { AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { ScreenHeader } from "@/components/ceres/Shell";
import { PremiumCard, OliveCard } from "@/components/ceres/Card";
import { Chip } from "@/components/ceres/Chip";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { AlertBanner } from "@/components/ceres/AlertBanner";
import { enrollment, upcomingPayments, paymentHistory } from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/pagos/")({
  head: () => ({
    meta: [
      { title: "Pagos — CERES Arts Company" },
      { name: "description", content: "Estado de inscripción, próximos vencimientos e historial." },
    ],
  }),
  component: PagosScreen,
});

function PagosScreen() {
  const urgent = upcomingPayments.find((p) => p.daysUntil <= 7);
  const statusTone =
    enrollment.status === "activo"
      ? "olive"
      : enrollment.status === "suspendido"
        ? "gold"
        : "ivory";

  return (
    <>
      <ScreenHeader eyebrow="Tu inscripción" title="Pagos" />
      <main className="space-y-8 px-6 pt-4">
        <section>
          <OliveCard>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                  Estado de inscripción
                </span>
                <h2 className="font-serif text-3xl italic capitalize">{enrollment.status}</h2>
                <p className="pt-1 text-xs text-ivory/70">{enrollment.plan}</p>
              </div>
              <span className="grid size-10 place-items-center rounded-full bg-ivory/10 text-gold">
                <CheckCircle2 className="size-4" strokeWidth={1.5} />
              </span>
            </div>
            <div className="mt-5 border-t border-ivory/10 pt-4">
              <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Vigente hasta</p>
              <p className="mt-1 font-serif text-lg italic text-ivory">{enrollment.validUntil}</p>
            </div>
          </OliveCard>
        </section>

        {urgent ? (
          <AlertBanner
            tone="warn"
            title={`Vence en ${urgent.daysUntil} días`}
            detail={`${urgent.concept} · €${urgent.amount}`}
          />
        ) : null}

        <section>
          <SectionHeader eyebrow="Próximos vencimientos" />
          <div className="space-y-2">
            {upcomingPayments.map((p) => {
              const soon = p.daysUntil <= 7;
              return (
                <PremiumCard key={p.id} className="flex items-center gap-4">
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-full ${
                      soon ? "bg-gold/20 text-gold" : "bg-cream text-olive/60"
                    }`}
                  >
                    {soon ? (
                      <AlertCircle className="size-4" strokeWidth={1.5} />
                    ) : (
                      <Clock className="size-4" strokeWidth={1.5} />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-base italic text-olive">{p.concept}</p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
                      {p.dueDate}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-lg italic text-olive">€{p.amount}</p>
                    <p
                      className={`text-[9px] font-semibold uppercase tracking-[0.18em] ${
                        soon ? "text-gold" : "text-charcoal/45"
                      }`}
                    >
                      en {p.daysUntil} d
                    </p>
                  </div>
                </PremiumCard>
              );
            })}
          </div>
        </section>

        <section>
          <SectionHeader eyebrow="Historial de pagos" />
          <PremiumCard className="space-y-3 bg-cream/30">
            {paymentHistory.map((p, i) => (
              <div
                key={p.id}
                className={`flex items-center justify-between ${
                  i < paymentHistory.length - 1 ? "border-b border-olive/10 pb-3" : ""
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-olive">{p.concept}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-charcoal/50">
                    {p.date}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Chip tone="ivory">Pagado</Chip>
                  <span className="font-serif text-base italic text-olive">€{p.amount}</span>
                </div>
              </div>
            ))}
          </PremiumCard>
        </section>
      </main>
    </>
  );
}