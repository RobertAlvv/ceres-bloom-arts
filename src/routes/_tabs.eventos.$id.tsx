// import { createFileRoute, Link, notFound } from "@tanstack/react-router";
// import { useState } from "react";
// import {
//   ArrowLeft,
//   Bookmark,
//   CalendarPlus,
//   Check,
//   ChevronDown,
//   Clock,
//   Gem,
//   MapPin,
//   Share2,
//   Sparkles,
//   Users,
// } from "lucide-react";
// import { OliveCard, PremiumCard } from "@/components/ceres/Card";
// import { Chip } from "@/components/ceres/Chip";
// import { LaurelMark } from "@/components/ceres/LaurelMark";
// import { PlaceholderVisual } from "@/components/ceres/PlaceholderVisual";
// import { SectionHeader } from "@/components/ceres/SectionHeader";
// import { events, type EventItem } from "@/lib/mock/data";
// import { StatusPill } from "@/components/ceres/StatusPill";

// export const Route = createFileRoute("/_tabs/eventos/$id")({
//   head: ({ params }) => {
//     const e = events.find((x) => x.id === params.id);
//     return {
//       meta: [
//         { title: `${e?.title ?? "Evento"} — CERES Arts Company` },
//         { name: "description", content: e?.tagline ?? "Detalle del evento." },
//       ],
//     };
//   },
//   loader: ({ params }) => {
//     const event = events.find((e) => e.id === params.id);
//     if (!event) throw notFound();
//     return { event };
//   },
//   component: EventDetail,
//   notFoundComponent: () => (
//     <div className="px-6 pt-20 text-center text-charcoal/60">
//       Evento no encontrado.
//     </div>
//   ),
//   errorComponent: () => (
//     <div className="px-6 pt-20 text-center text-charcoal/60">
//       No pudimos cargar este evento.
//     </div>
//   ),
// });

// function EventDetail() {
//   const { event } = Route.useLoaderData() as { event: EventItem };
//   const [programOpen, setProgramOpen] = useState(false);
//   const seatsLeft = event.capacity - event.attending;
//   const fillPct = Math.min(100, Math.round((event.attending / event.capacity) * 100));
//   const related = events
//     .filter((e) => e.id !== event.id && (e.category === event.category || e.level === event.level))
//     .slice(0, 3);

//   const cta =
//     event.status === "confirmed"
//       ? "Nos vemos en la pista"
//       : event.status === "reserved"
//         ? "Confirmar mi lugar"
//         : event.status === "past"
//           ? "Ver memorias de la noche"
//           : "Reservar mi lugar";

//   return (
//     <>
//       <header className="flex items-center justify-between px-6 pb-2 pt-10">
//         <Link
//           to="/eventos"
//           className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-olive/70"
//         >
//           <ArrowLeft className="size-3.5" strokeWidth={2} />
//           Eventos
//         </Link>
//         <div className="flex items-center gap-2">
//           <button className="grid size-8 place-items-center rounded-full border border-olive/15 text-olive/70">
//             <Bookmark className="size-3.5" strokeWidth={1.5} />
//           </button>
//           <button className="grid size-8 place-items-center rounded-full border border-olive/15 text-olive/70">
//             <Share2 className="size-3.5" strokeWidth={1.5} />
//           </button>
//         </div>
//       </header>

//       <main className="space-y-7 px-6 pt-4">
//         <section className="relative overflow-hidden rounded-[2rem]">
//           <PlaceholderVisual
//             variant={event.category === "Workshop" ? "gold" : "olive"}
//             className="aspect-[5/4] w-full rounded-[2rem]"
//           />
//           <div className="absolute left-5 top-5 flex items-center gap-2">
//             <Chip tone="gold">{event.category}</Chip>
//             <StatusPill status={event.status} variant="dark" />
//           </div>
//           {event.daysUntil != null && event.status !== "past" ? (
//             <div className="absolute right-5 top-5 rounded-full bg-ivory/15 px-3 py-1.5 text-ivory backdrop-blur-md">
//               <span className="text-[9px] uppercase tracking-[0.22em] text-gold">En</span>
//               <span className="ml-2 font-serif text-sm italic">{event.daysUntil} días</span>
//             </div>
//           ) : null}
//           <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-olive-deep/85 via-olive/40 to-transparent p-6 text-ivory">
//             <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
//               {event.date}
//             </span>
//             <h1 className="mt-1 font-serif text-3xl italic leading-tight">
//               {event.title}
//             </h1>
//             <p className="mt-1 text-sm text-ivory/80">{event.tagline}</p>
//           </div>
//         </section>

//         <section className="grid grid-cols-2 gap-3">
//           <DetailTile icon={<Clock className="size-4" strokeWidth={1.5} />} label="Horario" value={event.time} />
//           <DetailTile icon={<Sparkles className="size-4" strokeWidth={1.5} />} label="Duración" value={event.duration ?? "—"} />
//           <DetailTile icon={<MapPin className="size-4" strokeWidth={1.5} />} label="Salón" value={event.location} />
//           <DetailTile icon={<Gem className="size-4" strokeWidth={1.5} />} label="Nivel" value={event.level ?? "Todos"} />
//         </section>

//         <section>
//           <PremiumCard>
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
//                   La pista se va llenando
//                 </p>
//                 <p className="mt-1 font-serif text-lg italic text-olive">
//                   {event.attending} de {event.capacity} bailarines confirmados
//                 </p>
//               </div>
//               <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-olive/70">
//                 <Users className="size-3.5" strokeWidth={1.5} />
//                 {seatsLeft} lugares libres
//               </span>
//             </div>
//             <div className="mt-4 h-1 overflow-hidden rounded-full bg-olive/8">
//               <div
//                 className="h-full rounded-full bg-gradient-to-r from-olive to-gold"
//                 style={{ width: `${fillPct}%` }}
//               />
//             </div>
//           </PremiumCard>
//         </section>

//         <section>
//           <SectionHeader eyebrow="Sobre esta experiencia" />
//           <PremiumCard>
//             <p className="text-sm leading-relaxed text-charcoal/75">
//               {event.description}
//             </p>
//             <div className="mt-4 border-t border-olive/10 pt-4">
//               <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
//                 Quien te acompaña
//               </p>
//               <p className="mt-1 font-serif text-lg italic text-olive">
//                 {event.instructor ?? event.host}
//               </p>
//             </div>
//           </PremiumCard>
//         </section>

//         {event.includes && event.includes.length > 0 ? (
//           <section>
//             <SectionHeader eyebrow="Qué vas a vivir" />
//             <PremiumCard>
//               <ul className="space-y-3">
//                 {event.includes.map((it) => (
//                   <li key={it} className="flex items-center gap-3 text-sm text-charcoal/75">
//                     <span className="grid size-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
//                       <Check className="size-3" strokeWidth={2.5} />
//                     </span>
//                     {it}
//                   </li>
//                 ))}
//               </ul>
//               {event.requirements && event.requirements.length > 0 ? (
//                 <div className="mt-5 border-t border-olive/10 pt-4">
//                   <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
//                     Antes de venir
//                   </p>
//                   <ul className="space-y-1.5 text-xs text-charcoal/65">
//                     {event.requirements.map((r) => (
//                       <li key={r}>· {r}</li>
//                     ))}
//                   </ul>
//                 </div>
//               ) : null}
//             </PremiumCard>
//           </section>
//         ) : null}

//         <section>
//           <PremiumCard>
//             <button
//               onClick={() => setProgramOpen((v) => !v)}
//               className="flex w-full items-center justify-between"
//             >
//               <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
//                 Así fluye la noche
//               </span>
//               <ChevronDown
//                 className={`size-4 text-olive/60 transition-transform ${programOpen ? "rotate-180" : ""}`}
//                 strokeWidth={1.5}
//               />
//             </button>
//             {programOpen ? (
//               <ol className="mt-4 space-y-4 border-t border-olive/10 pt-4">
//                 {event.program.map((p, i) => (
//                   <li key={p.time} className="flex gap-4">
//                     <div className="flex flex-col items-center">
//                       <span className="font-serif text-base italic text-olive">{p.time}</span>
//                       {i < event.program.length - 1 ? (
//                         <span className="mt-1 h-full w-px flex-1 bg-gold/30" />
//                       ) : null}
//                     </div>
//                     <p className="flex-1 pt-1 text-sm text-charcoal/75">{p.title}</p>
//                   </li>
//                 ))}
//               </ol>
//             ) : null}
//           </PremiumCard>
//         </section>

//         <section>
//           <OliveCard>
//             <div className="text-center">
//               <LaurelMark className="mx-auto h-3 w-14 text-gold/80" />
//               <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-gold">
//                 Para vestir
//               </p>
//               <p className="mt-2 font-serif text-lg italic text-ivory">
//                 {event.dressCode}
//               </p>
//             </div>
//           </OliveCard>
//         </section>
 

       

//         <section className="sticky bottom-24 pt-2">
//           <div className="flex items-center gap-2">
//             <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-olive py-4 text-sm font-semibold uppercase tracking-[0.22em] text-ivory shadow-elevated">
//               {event.status === "confirmed" ? (
//                 <Check className="size-4" strokeWidth={2} />
//               ) : null}
//               {cta}
//             </button>
//             <button className="grid size-14 shrink-0 place-items-center rounded-2xl bg-ivory text-olive ring-1 ring-olive/15 shadow-soft">
//               <CalendarPlus className="size-5" strokeWidth={1.5} />
//             </button>
//           </div>
//           <p className="mt-2 text-center text-[10px] uppercase tracking-[0.2em] text-charcoal/45">
//             {event.attending} bailarines confirmados · {event.host}
//           </p>
//         </section>
//       </main>
//     </>
//   );
// }

// function DetailTile({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
//   return (
//     <PremiumCard className="bg-cream/40 p-4">
//       <div className="flex items-center gap-2 text-olive/70">
//         {icon}
//         <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
//           {label}
//         </span>
//       </div>
//       <p className="mt-2 font-serif text-base italic leading-tight text-olive">
//         {value}
//       </p>
//     </PremiumCard>
//   );
// }









import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  CalendarPlus,
  Check,
  Clock,
  Gem,
  MapPin,
  Share2,
  Sparkles,
  Users,
} from "lucide-react";

import { OliveCard, PremiumCard } from "@/components/ceres/Card";
import { Chip } from "@/components/ceres/Chip";
import { PlaceholderVisual } from "@/components/ceres/PlaceholderVisual";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { events, type EventItem } from "@/lib/mock/data";
import { StatusPill } from "@/components/ceres/StatusPill";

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
  const fillPct = Math.min(100, Math.round((event.attending / event.capacity) * 100));

  const cta =
    event.status === "confirmed"
      ? "Nos vemos en la pista"
      : event.status === "reserved"
        ? "Reservar mi lugar"
        : event.status === "past"
          ? "Ver memorias de la noche"
          : "Reservar mi lugar";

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

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="grid size-8 place-items-center rounded-full border border-olive/15 text-olive/70"
          >
            <CalendarPlus className="size-3.5" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            className="grid size-8 place-items-center rounded-full border border-olive/15 text-olive/70"
          >
            <Share2 className="size-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <main className="space-y-6 px-6 pt-4">
        <section className="relative overflow-hidden rounded-[2rem]">
          <PlaceholderVisual
            variant={event.category === "Taller" ? "gold" : "olive"}
            className="aspect-[4/3] w-full rounded-[2rem]"
          />

          <div className="absolute left-5 top-5 flex items-center gap-2">
            <Chip tone="gold_light">{event.category}</Chip>
          </div>

          {event.daysUntil != null && event.status !== "past" ? (
            <div className="absolute right-5 top-5 rounded-full bg-ivory/15 px-2 text-ivory ">
              <span className="text-[9px] uppercase tracking-[0.01em] text-gold">
              En
              </span>
              <span className="ml-1 font-serif text-[11px] italic">
              {event.daysUntil} días
              </span>
            </div>
          ) : null}

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-olive-deep/85 via-olive/35 to-transparent p-6 text-ivory">
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
              {event.date}
            </span>
            <h1 className="mt-1 font-serif text-3xl italic leading-tight">
              {event.title}
            </h1>
            <p className="mt-1 max-w-[22rem] text-sm text-ivory/80">
              {event.tagline}
            </p>
          </div>
        </section>

        <section>
          <PremiumCard className="bg-cream/40 p-4">
            <div className="grid grid-cols-2 gap-3">
              <MetaLine
                icon={<Clock className="size-4" strokeWidth={1.5} />}
                label="Horario"
                value={event.time}
              />
              <MetaLine
                icon={<Sparkles className="size-4" strokeWidth={1.5} />}
                label="Duración"
                value={event.duration ?? "—"}
              />
              <MetaLine
                icon={<MapPin className="size-4" strokeWidth={1.5} />}
                label="Salón"
                value={event.location}
              />
              <MetaLine
                icon={<Gem className="size-4" strokeWidth={1.5} />}
                label="Nivel"
                value={event.level ?? "Todos"}
              />
              <div className="col-span-2">
                <MetaLine
                  icon={<Users className="size-4" strokeWidth={1.5} />}
                  label="Te acompaña"
                  value={event.instructor ?? event.host}
                />
              </div>
            </div>
          </PremiumCard>
        </section>

        {event.includes && event.includes.length > 0 ? (
          <section>
            <SectionHeader eyebrow="Qué vas a vivir" />
            <PremiumCard>
              <ul className="space-y-3">
                {event.includes.map((it) => (
                  <li key={it} className="flex items-center gap-3 text-sm text-charcoal/75">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                      <Check className="size-3" strokeWidth={2.5} />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
              {event.requirements && event.requirements.length > 0 ? (
                <div className="mt-5 border-t border-olive/10 pt-4">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Antes de venir
                  </p>
                  <ul className="space-y-1.5 text-xs text-charcoal/65">
                    {event.requirements.map((r) => (
                      <li key={r}>· {r}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </PremiumCard>
          </section>
        ) : null}

        <section>
          <PremiumCard className="p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  La pista se va llenando
                </p>
                <p className="mt-1 font-serif text-lg italic text-olive">
                  {event.attending} confirmados
                </p>
              </div>

              <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-olive/70">
                <Users className="size-3.5" strokeWidth={1.5} />
                {seatsLeft} disponibles
              </span>
            </div>

            <div className="mt-4 h-1 overflow-hidden rounded-full bg-olive/8">
              <div
                className="h-full rounded-full bg-gradient-to-r from-olive to-gold"
                style={{ width: `${fillPct}%` }}
              />
            </div>
          </PremiumCard>
        </section>

        <section>
          <div className="rounded-[1.75rem] bg-olive/95 p-5 text-center text-ivory shadow-elevated">
            <p className="text-[10px] uppercase tracking-[0.24em] text-gold/80">
              Para vestir
            </p>
            <p className="mt-2 font-serif text-lg italic">
              {event.dressCode}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ivory/70">
              Calzado cómodo y ganas de bailar.
            </p>
          </div>
        </section>

        <section className="sticky bottom-24 pt-2">
          <div className="flex items-center gap-2">
            <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-olive py-4 text-sm font-semibold uppercase tracking-[0.22em] text-ivory shadow-elevated">
              {event.status === "confirmed" ? (
                <Check className="size-4" strokeWidth={2} />
              ) : null}
              {cta}
            </button>
          </div>

        </section>
      </main>
    </>
  );
}

function MetaLine({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-ivory/60 p-3">
      <div className="flex items-center gap-2 text-olive/70">
        {icon}
        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
          {label}
        </span>
      </div>
      <p className="mt-2 font-serif text-base italic leading-tight text-olive">
        {value}
      </p>
    </div>
  );
}