import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ChevronRight, X } from "lucide-react";
import { PremiumCard } from "@/components/ceres/Card";
import { Chip } from "@/components/ceres/Chip";
import { PlaceholderVisual } from "@/components/ceres/PlaceholderVisual";
import { EmptyState } from "@/components/ceres/EmptyState";
import { StatusPill } from "@/components/ceres/StatusPill";
import { events } from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/eventos/mis")({
  head: () => ({
    meta: [
      { title: "Mis eventos — CERES Arts Company" },
      { name: "description", content: "Eventos donde ya confirmaste tu lugar." },
    ],
  }),
  component: MisEventosScreen,
});

function MisEventosScreen() {
  const initial = events.filter((e) => e.status === "confirmed" || e.status === "reserved");
  const [list, setList] = useState(initial);

  return (
    <>
      <header className="flex items-center justify-between px-6 pb-2 pt-10">
        <Link
          to="/eventos"
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-olive/70"
        >
          <ArrowLeft className="size-3.5" strokeWidth={2} />
          Eventos
        </Link>
      </header>

      <div className="px-6 pt-2 pb-6">
        <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
          Tu agenda
        </span>
        <h1 className="mt-1 font-serif text-4xl italic text-olive">Mis eventos</h1>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
          Donde ya tienes tu lugar confirmado o reservado.
        </p>
      </div>

      <main className="space-y-3 px-6">
        {list.length === 0 ? (
          <EmptyState
            title="Aún no has reservado ningún evento"
            description="Explora la cartelera y reserva tu próximo encuentro en pista."
          />
        ) : (
          list.map((e) => (
            <PremiumCard key={e.id} className="flex items-center gap-4">
              <PlaceholderVisual
                variant={e.category === "Workshop" ? "gold" : e.category === "Social" ? "olive" : "cream"}
                className="size-20 shrink-0 rounded-2xl"
              />
              <div className="min-w-0 flex-1">
                <Chip tone="olive">{e.category}</Chip>
                <Link to="/eventos/$id" params={{ id: e.id }}>
                  <h3 className="mt-2 truncate font-serif text-lg italic text-olive">{e.title}</h3>
                </Link>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
                  {e.date} · {e.time.split("—")[0].trim()}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <StatusPill status={e.status} />
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Link
                  to="/eventos/$id"
                  params={{ id: e.id }}
                  className="grid size-8 place-items-center rounded-full bg-cream/60 text-olive ring-1 ring-olive/10"
                >
                  <ChevronRight className="size-4" strokeWidth={1.5} />
                </Link>
                <button
                  onClick={() => setList((prev) => prev.filter((x) => x.id !== e.id))}
                  className="inline-flex items-center gap-1 rounded-full border border-olive/15 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-charcoal/65"
                >
                  <X className="size-3" strokeWidth={2} />
                  Cancelar
                </button>
              </div>
            </PremiumCard>
          ))
        )}
      </main>
    </>
  );
}