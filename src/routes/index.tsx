import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import logo from "@/assets/ceres-logo.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CERES Arts Company" },
      {
        name: "description",
        content:
          "Una academia artística premium de danza y movimiento. Sigue tus clases, tu progreso y tu trayectoria.",
      },
      { property: "og:title", content: "CERES Arts Company" },
      {
        property: "og:description",
        content:
          "Una academia artística premium de danza y movimiento.",
      },
    ],
  }),
  component: SplashScreen,
});

function SplashScreen() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-ivory">
      <div className="paper-grain absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(at_50%_30%,oklch(0.94_0.02_85)_0%,transparent_60%)]" />

      <div className="relative mx-auto flex w-full max-w-[440px] flex-col items-center justify-between px-8 pb-16 pt-24">
        <div className="flex flex-1 flex-col items-center justify-center gap-8 animate-[fade-in_900ms_ease-out]">
          <div className="relative">
            <div className="absolute -inset-6 rounded-full bg-gold/10 blur-2xl" />
            <img
              src={logo}
              alt="CERES Arts Company"
              className="relative size-44 rounded-full object-cover ring-1 ring-olive/10"
            />
          </div>
          <div className="space-y-2 text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-gold">
              Est. MMXXIII
            </p>
            <h1 className="font-serif text-3xl italic text-olive">
              Una academia del movimiento
            </h1>
          </div>
        </div>

        <div className="w-full space-y-3 animate-[fade-in_900ms_ease-out_300ms_both]">
          <Link
            to="/login"
            className="block w-full rounded-2xl bg-olive py-4 text-center text-sm font-semibold uppercase tracking-[0.2em] text-ivory shadow-soft transition-transform active:scale-[0.98]"
          >
            Entrar a la Academia
          </Link>
          <p className="text-center text-[11px] uppercase tracking-[0.2em] text-charcoal/40">
            Miembros e invitados
          </p>
        </div>
      </div>
    </div>
  );
}
