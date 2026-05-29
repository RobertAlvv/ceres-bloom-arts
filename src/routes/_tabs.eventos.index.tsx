import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, MapPin, Users } from "lucide-react";
import { ScreenHeader } from "@/components/ceres/Shell";
import { PremiumCard, OliveCard } from "@/components/ceres/Card";
import { Chip } from "@/components/ceres/Chip";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import { PlaceholderVisual } from "@/components/ceres/PlaceholderVisual";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { events } from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/eventos/")({
  head: () => ({
    meta: [
      { title: "Eventos — CERES Arts Company" },
      { name: "description", content: "Galas, masterclasses y encuentros de la academia." },
    ],
  }),
  component: EventsScreen,
});

function EventsScreen() {
  const featured = events.find((e) => e.featured) ?? events[0];
  const rest = events.filter((e) => e.id !== featured.id);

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
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-ivory/80">
                  {featured.date}
                </span>
              </div>
              <h2 className="font-serif text-4xl leading-tight tracking-tight">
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
            </OliveCard>
          </Link>
        </section>

        <section>
          <SectionHeader eyebrow="Próximamente" />
          <div className="space-y-3">
            {rest.map((e) => (
              <Link
                key={e.id}
                to="/eventos/$id"
                params={{ id: e.id }}
                className="block transition-transform active:scale-[0.99]"
              >
                <PremiumCard className="flex items-center gap-4">
                  <PlaceholderVisual
                    variant={e.category === "Masterclass" ? "gold" : "cream"}
                    className="size-20 shrink-0 rounded-2xl"
                  />
                  <div className="min-w-0 flex-1">
                    <Chip tone="olive">{e.category}</Chip>
                    <h3 className="mt-2 truncate font-serif text-lg italic text-olive">
                      {e.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-charcoal/55">
                      {e.date} · {e.time.split("—")[0].trim()}
                    </p>
                  </div>
                  <ChevronRight className="size-4 shrink-0 text-olive/40" />
                </PremiumCard>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}