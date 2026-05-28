import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import logo from "@/assets/ceres-logo.jpeg";
import { LaurelMark } from "@/components/ceres/LaurelMark";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Iniciar sesión — CERES Arts Company" },
      { name: "description", content: "Inicia sesión en tu cuenta de CERES Arts Company." },
    ],
  }),
  component: LoginScreen,
});

function LoginScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("elena@ceres.studio");
  const [password, setPassword] = useState("•••••••••");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    navigate({ to: "/home" });
  }

  return (
    <div className="relative min-h-screen w-full bg-ivory">
      <div className="paper-grain absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(at_50%_0%,oklch(0.92_0.04_85)_0%,transparent_70%)]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[440px] flex-col px-8 pb-10 pt-14">
        <div className="flex flex-col items-center gap-4">
          <img src={logo} alt="CERES" className="size-20 rounded-full object-cover ring-1 ring-olive/10" />
          <LaurelMark className="h-3 w-16 text-gold/60" />
        </div>

        <div className="mt-10 space-y-2 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold">Bienvenida de nuevo</p>
          <h1 className="font-serif text-4xl italic leading-tight text-olive">Regresa al estudio</h1>
        </div>

        <form onSubmit={onSubmit} className="mt-10 space-y-5">
          <Field label="Correo" value={email} onChange={setEmail} type="email" autoComplete="email" />
          <Field label="Contraseña" value={password} onChange={setPassword} type="password" autoComplete="current-password" />
          <button type="submit" className="mt-4 w-full rounded-2xl bg-olive py-4 text-sm font-semibold uppercase tracking-[0.2em] text-ivory shadow-soft transition-transform active:scale-[0.98]">
            Iniciar sesión
          </button>
        </form>

        <div className="mt-auto pt-10 text-center text-[11px] uppercase tracking-[0.2em] text-charcoal/45">
          ¿Nueva en CERES?{" "}
          <Link to="/" className="font-semibold text-olive underline-offset-4 hover:underline">Solicita acceso</Link>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", autoComplete }: { label: string; value: string; onChange: (v: string) => void; type?: string; autoComplete?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.22em] text-olive/70">{label}</span>
      <input
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-olive/15 bg-ivory px-5 py-4 font-serif text-lg text-olive outline-none ring-0 transition-all focus:border-gold/60 focus:bg-cream/30"
      />
    </label>
  );
}
