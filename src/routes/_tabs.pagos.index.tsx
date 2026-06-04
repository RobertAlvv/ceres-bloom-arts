import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { ScreenHeader } from "@/components/ceres/Shell";
import { PremiumCard, OliveCard } from "@/components/ceres/Card";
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
  const [showAll, setShowAll] = useState(false);
  const visibleHistory = showAll ? paymentHistory : paymentHistory.slice(0, 3);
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
            {visibleHistory.map((p, i) => (
              <div
                key={p.id}
                className={`flex items-center justify-between ${
                  i < visibleHistory.length - 1 ? "border-b border-olive/10 pb-3" : ""
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-olive">{p.concept}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-charcoal/50">
                    {p.date}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <PaymentStatusBadge status={p.status ?? "pagado"} />
                  <span className="font-serif text-base italic text-olive">€{p.amount}</span>
                </div>
              </div>
            ))}
            {paymentHistory.length > 3 ? (
              <button
                onClick={() => setShowAll((v) => !v)}
                className="block w-full pt-1 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-olive underline-offset-4 hover:underline"
              >
                {showAll ? "Ver menos" : "Ver historial completo"}
              </button>
            ) : null}
          </PremiumCard>
        </section>
      </main>
    </>
  );
}

function PaymentStatusBadge({ status }: { status: "pagado" | "pendiente" | "vencido" }) {
  const map = {
    pagado: { label: "Pagado", cls: "bg-olive/8 text-olive border-olive/15" },
    pendiente: { label: "Pendiente", cls: "bg-amber-100 text-amber-700 border-amber-200" },
    vencido: { label: "Vencido", cls: "bg-red-100 text-red-700 border-red-200" },
  } as const;
  const m = map[status];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] ${m.cls}`}
    >
      {m.label}
    </span>
  );
}