import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Bookmark, CalendarPlus, ChevronRight, MapPin, Sparkles, Users } from "lucide-react";
import { ScreenHeader } from "@/components/ceres/Shell";
import { PremiumCard, OliveCard } from "@/components/ceres/Card";
import { Chip } from "@/components/ceres/Chip";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { PlaceholderVisual } from "@/components/ceres/PlaceholderVisual";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { events, favoriteEventIds, pastMemories, type EventItem } from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/eventos/")({
  head: () => ({
    meta: [
      { title: "Eventos — CERES Arts Company" },
      { name: "description", content: "Galas, masterclasses y encuentros de la academia." },
    ],
  }),
  component: EventsScreen,
});

const FILTERS = ["Todos", "Galas", "Masterclass", "Audiciones", "Encuentros"] as const;
type Filter = (typeof FILTERS)[number];

function matchesFilter(e: EventItem, f: Filter) {
  if (f === "Todos") return true;
  if (f === "Galas") return e.category === "Gala" || e.category === "Muestra";
  if (f === "Masterclass") return e.category === "Masterclass";
  if (f === "Audiciones") return e.category === "Audición";
  if (f === "Encuentros") return e.category === "Encuentro";
  return true;
}

function EventsScreen() {
  const [filter, setFilter] = useState<Filter>("Todos");

  const featured = events.find((e) => e.featured) ?? events[0];
  const mine = events.filter(
    (e) => e.status === "reserved" || e.status === "confirmed" || favoriteEventIds.includes(e.id),
  );
  const rest = events.filter((e) => e.id !== featured.id && matchesFilter(e, filter));

  return (
    <>
      <ScreenHeader eyebrow="Temporada" title="Eventos" />
      <div className="px-6 pb-2">
        <p className="text-sm leading-relaxed text-charcoal/65">
          Vive la academia más allá del estudio — galas, masterclasses y conversaciones íntimas.
        </p>
      </div>

      <main className="space-y-8 px-6 pt-6">
        <section>
          <SectionHeader eyebrow="Destacado" />
          <Link
            to="/eventos/$id"
            params={{ id: featured.id }}
            className="block transition-transform active:scale-[0.99]"
          >
            <OliveCard>
              <div className="mb-6 flex items-center justify-between">
                <Chip tone="gold">{featured.category}</Chip>
                <StatusPill status={featured.status} variant="dark" />
              </div>
              <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                {featured.date} · {featured.time.split("—")[0].trim()}
              </span>
              <h2 className="mt-2 font-serif text-4xl leading-tight tracking-tight">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                {featured.tagline}
              </p>
              <LaurelMark className="my-6 h-3 w-16 text-gold/70" />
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
                <span className="flex-1 rounded-full bg-ivory py-2.5 text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-olive">
                  Reservar plaza
                </span>
                <span className="grid size-10 place-items-center rounded-full border border-ivory/20 text-ivory/80">
                  <CalendarPlus className="size-4" strokeWidth={1.5} />
                </span>
              </div>
            </OliveCard>
          </Link>
        </section>

        {mine.length > 0 ? (
          <section>
            <SectionHeader eyebrow="Tus eventos" action={{ label: "Ver colección" }} />
            <div className="-mx-6 overflow-x-auto px-6 pb-2">
              <div className="flex gap-3">
                {mine.map((e) => (
                  <Link
                    key={e.id}
                    to="/eventos/$id"
                    params={{ id: e.id }}
                    className="block w-52 shrink-0 transition-transform active:scale-[0.99]"
                  >
                    <PremiumCard className="p-0 overflow-hidden">
                      <PlaceholderVisual
                        variant={e.category === "Masterclass" ? "gold" : e.category === "Gala" ? "olive" : "cream"}
                        className="aspect-[4/3] w-full"
                      />
                      <div className="p-4">
                        <StatusPill status={e.status} />
                        <h3 className="mt-2 line-clamp-2 font-serif text-base italic leading-tight text-olive">
                          {e.title}
                        </h3>
                        <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
                          {e.date}
                        </p>
                      </div>
                    </PremiumCard>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}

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
          <SectionHeader eyebrow="Próximamente" />
          {rest.length === 0 ? (
            <PremiumCard className="text-center">
              <Sparkles className="mx-auto size-5 text-gold" strokeWidth={1.5} />
              <p className="mt-3 font-serif text-base italic text-olive">
                Sin eventos en esta categoría
              </p>
              <p className="mt-1 text-xs text-charcoal/55">
                Prueba con otro filtro para descubrir más experiencias.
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
                        variant={e.category === "Masterclass" ? "gold" : e.category === "Gala" ? "olive" : "cream"}
                        className="size-20 shrink-0 rounded-2xl"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <Chip tone="olive">{e.category}</Chip>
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
                          {seatsLeft <= 10 && e.status !== "past" ? (
                            <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-gold">
                              {seatsLeft} plazas
                            </span>
                          ) : null}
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

        <section>
          <SectionHeader eyebrow="Memorias · Temporadas pasadas" />
          <div className="-mx-6 overflow-x-auto px-6 pb-2">
            <div className="flex gap-3">
              {pastMemories.map((m) => (
                <div key={m.id} className="w-44 shrink-0">
                  <PlaceholderVisual variant={m.variant} className="aspect-[4/5] w-full rounded-2xl" />
                  <p className="mt-2 px-1 font-serif text-sm italic leading-tight text-olive">
                    {m.title}
                  </p>
                  <p className="px-1 text-[10px] uppercase tracking-[0.18em] text-charcoal/50">
                    {m.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export function StatusPill({
  status,
  variant = "light",
}: {
  status: EventItem["status"];
  variant?: "light" | "dark";
}) {
  const map: Record<EventItem["status"], { label: string; cls: string; dark: string }> = {
    upcoming: {
      label: "Próximo",
      cls: "bg-olive/8 text-olive border-olive/15",
      dark: "bg-ivory/10 text-ivory border-ivory/20",
    },
    reserved: {
      label: "Reservado",
      cls: "bg-gold/15 text-olive border-gold/30",
      dark: "bg-gold/20 text-gold border-gold/30",
    },
    confirmed: {
      label: "Confirmado",
      cls: "bg-olive text-ivory border-olive",
      dark: "bg-gold text-olive border-gold",
    },
    limited: {
      label: "Cupos limitados",
      cls: "bg-gold/10 text-gold border-gold/40",
      dark: "bg-gold/20 text-gold border-gold/40",
    },
    past: {
      label: "Finalizado",
      cls: "bg-charcoal/5 text-charcoal/55 border-charcoal/10",
      dark: "bg-ivory/5 text-ivory/60 border-ivory/10",
    },
  };
  const m = map[status];
  const cls = variant === "dark" ? m.dark : m.cls;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] ${cls}`}
    >
      <span className="size-1 rounded-full bg-current opacity-70" />
      {m.label}
    </span>
  );
}