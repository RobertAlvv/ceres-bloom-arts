import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Bookmark, CalendarPlus, ChevronRight, MapPin, Sparkles, Users, X } from "lucide-react";
import { ScreenHeader } from "@/components/ceres/Shell";
import { PremiumCard, OliveCard } from "@/components/ceres/Card";
import { Chip } from "@/components/ceres/Chip";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { PlaceholderVisual } from "@/components/ceres/PlaceholderVisual";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { events, favoriteEventIds, type EventItem } from "@/lib/mock/data";
import { StatusPill } from "@/components/ceres/StatusPill";
import { EmptyState } from "@/components/ceres/EmptyState";

export const Route = createFileRoute("/_tabs/eventos/")({
  head: () => ({
    meta: [
      { title: "Eventos — CERES Arts Company" },
      { name: "description", content: "Galas, masterclasses y encuentros de la academia." },
    ],
  }),
  component: EventsScreen,
});

const FILTERS = ["Todos", "Sociales", "Talleres", "Circuitos", "Prácticas"] as const;
type Filter = (typeof FILTERS)[number];

function matchesFilter(e: EventItem, f: Filter) {
  if (f === "Todos") return true;
  if (f === "Sociales") return e.category === "Social" || e.category === "Muestra";
  if (f === "Talleres") return e.category === "Taller";
  if (f === "Circuitos") return e.category === "Circuito";
  if (f === "Prácticas") return e.category === "Práctica";
  return true;
}

function EventsScreen() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [view, setView] = useState<"todos" | "mis">("todos");

  const featured = events.find((e) => e.featured) ?? events[0];
  const myEventsCount = events.filter(
    (e) => e.status === "reserved" || e.status === "confirmed",
  ).length;
  const rest = events.filter((e) => e.id !== featured.id && matchesFilter(e, filter));

  return (
    <>
      <ScreenHeader eyebrow="Temporada" title="Eventos" fontSize="md"/>
      <div className="px-6 ">
        <div className="flex gap-1 rounded-full bg-cream/60 p-1 ring-1 ring-olive/8">
          {(["todos", "mis"] as const).map((v) => {
            const active = v === view;
            const label = v === "todos" ? "Todos" : "Mis eventos";
            return (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                  active ? "bg-olive text-ivory" : "text-olive/70"
                }`}
              >
                {label}
                {v === "mis" && myEventsCount > 0 ? (
                  <span
                    className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold leading-none ${
                      active ? "bg-ivory text-olive" : "bg-olive text-ivory"
                    }`}
                  >
                    <span className="relative left-[1px]">{myEventsCount}</span>
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {view === "mis" ? (
        <MisEventosPanel />
      ) : (
        <main className="space-y-8 px-6 pt-6">
          <section>
          <SectionHeader eyebrow="Destacado" />
          <Link
            to="/eventos/$id"
            params={{ id: featured.id }}
            className="block transition-transform active:scale-[0.99]"
          >
            <OliveCard>
              <div className="mb-4 flex items-center justify-between">
                <Chip tone="gold_white">{featured.category}</Chip>
                <StatusPill status={featured.status} variant="dark" />
              </div>
              <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                {featured.date} · {featured.time.split("—")[0].trim()}
              </span>
              <h2 className="mt-2 font-serif text-4xl leading-tight tracking-tight">
                {featured.title}
              </h2>
              <p className="mt-3 mb-4 text-sm leading-relaxed text-ivory/75">
                {featured.tagline}
              </p> 
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-ivory/70">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" strokeWidth={1.5} />
                  {featured.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="size-3.5" strokeWidth={1.5} />
                  {featured.attending}/{featured.capacity}
                </span>
              </div>
              <div className="mt-5 flex items-center gap-2">
                <span className="flex-1 rounded-2xl bg-gold py-4 text-center text-[12px] font-semibold uppercase tracking-[0.22em] text-olive">
                  Reservar mi lugar
                </span>
              </div>
            </OliveCard>
          </Link>
        </section>

        <section>
          <SectionHeader eyebrow="Explorar" />
          <div className="-mx-6 overflow-x-auto px-6 pb-3">
            <div className="flex gap-2">
              {FILTERS.map((f) => {
                const active = f === filter;
                return (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                      active
                        ? "border-olive bg-olive text-ivory"
                        : "border-olive/15 bg-ivory text-olive/70"
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section>
          <SectionHeader eyebrow="Próximos encuentros" />
          {rest.length === 0 ? (
            <PremiumCard className="text-center">
              <Sparkles className="mx-auto size-5 text-gold" strokeWidth={1.5} />
              <p className="mt-3 font-serif text-base italic text-olive">
                Aún no hay eventos en esta categoría
              </p>
              <p className="mt-1 text-xs text-charcoal/55">
                Cambia de filtro y descubre más experiencias para bailar.
              </p>
            </PremiumCard>
          ) : (
            <div className="space-y-3">
              {rest.map((e) => {
                const seatsLeft = e.capacity - e.attending;
                const isFav = favoriteEventIds.includes(e.id);
                return (
                  <Link
                    key={e.id}
                    to="/eventos/$id"
                    params={{ id: e.id }}
                    className="block transition-transform active:scale-[0.99]"
                  >
                    <PremiumCard className="flex items-center gap-4">
                      <PlaceholderVisual
                        variant={e.category === "Taller" ? "gold" : e.category === "Social" ? "olive" : "cream"}
                        className="size-20 shrink-0 rounded-2xl"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <Chip tone="olive" fontSize="xs">
                            {e.category}
                          </Chip>
                          {isFav ? (
                            <Bookmark className="size-3 fill-gold text-gold" strokeWidth={1.5} />
                          ) : null}
                        </div>
                        <h3 className="mt-2 truncate font-serif text-lg italic text-olive">
                          {e.title}
                        </h3>
                        <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
                          {e.date} · {e.time.split("—")[0].trim()}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <StatusPill status={e.status} />
                        </div>
                      </div>
                      <ChevronRight className="size-4 shrink-0 text-olive/40" />
                    </PremiumCard>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
        </main>
      )}
    </>
  );
}

 

function MisEventosPanel() {
  const initial = events.filter(
    (e) => e.status === "confirmed" || e.status === "reserved",
  );
  const [list, setList] = useState(initial);

  return (
    <main className="space-y-4 px-6 pt-5 pb-8">
      {list.length === 0 ? (
        <EmptyState
          title="Aún no has reservado ningún evento"
          detail="Explora la cartelera y reserva tu próximo encuentro en pista."
        />
      ) : (
        list.map((e) => {
          const isWorkshop = e.category === "Taller";

          return (
            <PremiumCard
              key={e.id}
              className="group flex items-start gap-3.5 p-4 transition-transform active:scale-[0.99]"
            >
              <PlaceholderVisual
                variant={
                  isWorkshop ? "gold" : e.category === "Social" ? "olive" : "cream"
                }
                className="size-[72px] shrink-0 rounded-2xl"
              />

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <Chip tone="olive" fontSize="xs">
                    {e.category}
                  </Chip>

                  <Link
                    to="/eventos/$id"
                    params={{ id: e.id }}
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-cream/60 text-olive ring-1 ring-olive/10 transition-transform group-active:scale-95"
                    aria-label={`Ver detalle de ${e.title}`}
                  >
                    <ChevronRight className="size-4" strokeWidth={1.5} />
                  </Link>
                </div>

                <Link to="/eventos/$id" params={{ id: e.id }}>
                  <h3 className="mt-2 line-clamp-2 font-serif text-[22px] italic leading-[1.05] text-olive">
                    {e.title}
                  </h3>
                </Link>

                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
                  {e.date} · {e.location}
                </p>

                <div className="mt-2">
                  <ReservationBadge
                    status={e.status === "confirmed" ? "confirmado" : "espera"}
                  />
                </div>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setList((prev) => prev.filter((x) => x.id !== e.id))}
                    className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/55 transition-colors hover:text-charcoal/75"
                  >
                    <X className="size-3" strokeWidth={2} />
                    Cancelar reserva
                  </button>
                </div>
              </div>
            </PremiumCard>
          );
        })
      )}
    </main>
  );
}

function ReservationBadge({ status }: { status: "confirmado" | "espera" }) {
  const map = {
    confirmado: {
      label: "Confirmado",
      cls: "bg-green-100 text-green-700 border-green-200",
    },
    espera: {
      label: "En espera",
      cls: "bg-amber-100 text-amber-700 border-amber-200",
    },
  } as const;

  const m = map[status];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] ${m.cls}`}
    >
      <span className="size-1 rounded-full bg-current opacity-70" />
      {m.label}
    </span>
  );
}