import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Clock, MapPin, Users } from "lucide-react";
import { OliveCard, PremiumCard } from "@/components/ceres/Card";
import { Chip } from "@/components/ceres/Chip";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { PlaceholderVisual } from "@/components/ceres/PlaceholderVisual";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { events, type EventItem } from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/eventos/$id")({
  head: ({ params }) => {
    const e = events.find((x) => x.id === params.id);
    return {
      meta: [
        { title: `${e?.title ?? "Evento"} — CERES Arts Company` },
        { name: "description", content: e?.tagline ?? "Detalle del evento." },
      ],
    };
  },
  loader: ({ params }) => {
    const event = events.find((e) => e.id === params.id);
    if (!event) throw notFound();
    return { event };
  },
  component: EventDetail,
  notFoundComponent: () => (
    <div className="px-6 pt-20 text-center text-charcoal/60">
      Evento no encontrado.
    </div>
  ),
  errorComponent: () => (
    <div className="px-6 pt-20 text-center text-charcoal/60">
      No pudimos cargar este evento.
    </div>
  ),
});

function EventDetail() {
  const { event } = Route.useLoaderData() as { event: EventItem };
  const seatsLeft = event.capacity - event.attending;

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
        <Chip tone="gold">{event.category}</Chip>
      </header>

      <main className="space-y-7 px-6 pt-4">
        <section className="relative overflow-hidden rounded-[2rem]">
          <PlaceholderVisual
            variant={event.category === "Masterclass" ? "gold" : "olive"}
            className="aspect-[5/4] w-full rounded-[2rem]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-olive-deep/85 via-olive/40 to-transparent p-6 text-ivory">
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
              {event.date}
            </span>
            <h1 className="mt-1 font-serif text-3xl italic leading-tight">
              {event.title}
            </h1>
            <p className="mt-1 text-sm text-ivory/80">{event.tagline}</p>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-3">
          <DetailTile icon={<Calendar className="size-4" strokeWidth={1.5} />} label="Fecha" value={event.date} />
          <DetailTile icon={<Clock className="size-4" strokeWidth={1.5} />} label="Horario" value={event.time} />
          <DetailTile icon={<MapPin className="size-4" strokeWidth={1.5} />} label="Lugar" value={event.location} />
          <DetailTile icon={<Users className="size-4" strokeWidth={1.5} />} label="Plazas" value={`${seatsLeft} libres`} />
        </section>

        <section>
          <SectionHeader eyebrow="Sobre el evento" />
          <PremiumCard>
            <p className="text-sm leading-relaxed text-charcoal/75">
              {event.description}
            </p>
            <div className="mt-4 border-t border-olive/10 pt-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                Anfitrión
              </p>
              <p className="mt-1 font-serif text-lg italic text-olive">
                {event.host}
              </p>
            </div>
          </PremiumCard>
        </section>

        <section>
          <SectionHeader eyebrow="Programa de la velada" />
          <PremiumCard>
            <ol className="space-y-4">
              {event.program.map((p, i) => (
                <li key={p.time} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="font-serif text-base italic text-olive">
                      {p.time}
                    </span>
                    {i < event.program.length - 1 ? (
                      <span className="mt-1 h-full w-px flex-1 bg-gold/30" />
                    ) : null}
                  </div>
                  <p className="flex-1 pt-1 text-sm text-charcoal/75">{p.title}</p>
                </li>
              ))}
            </ol>
          </PremiumCard>
        </section>

        <section>
          <OliveCard>
            <div className="text-center">
              <LaurelMark className="mx-auto h-3 w-14 text-gold/80" />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-gold">
                Etiqueta
              </p>
              <p className="mt-2 font-serif text-lg italic text-ivory">
                {event.dressCode}
              </p>
            </div>
          </OliveCard>
        </section>

        <section className="sticky bottom-24 pt-2">
          <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-olive py-4 text-sm font-semibold uppercase tracking-[0.22em] text-ivory shadow-elevated">
            Reservar mi plaza
          </button>
          <p className="mt-2 text-center text-[10px] uppercase tracking-[0.2em] text-charcoal/45">
            {event.attending} miembros confirmados
          </p>
        </section>
      </main>
    </>
  );
}

function DetailTile({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <PremiumCard className="bg-cream/40 p-4">
      <div className="flex items-center gap-2 text-olive/70">
        {icon}
        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
          {label}
        </span>
      </div>
      <p className="mt-2 font-serif text-base italic leading-tight text-olive">
        {value}
      </p>
    </PremiumCard>
  );
}