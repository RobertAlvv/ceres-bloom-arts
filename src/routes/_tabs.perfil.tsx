import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Settings, Bell, ChevronRight, ChevronDown, LogOut, TrendingUp, Pencil, Check } from "lucide-react";
import { AvatarBadge } from "@/components/ceres/Avatar";
import { Chip } from "@/components/ceres/Chip";
import { PremiumCard } from "@/components/ceres/Card";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import { LaurelMark } from "@/components/ceres/LaurelMark";
import {
  achievements,
  classes,
  emergencyContact as ecMock,
  enrollment,
  personalInfo as piMock,
  user,
} from "@/lib/mock/data";

export const Route = createFileRoute("/_tabs/perfil")({
  head: () => ({
    meta: [
      { title: "Perfil — CERES Arts Company" },
      { name: "description", content: "Tu perfil de CERES, trayectoria y logros." },
    ],
  }),
  component: ProfileScreen,
});

function ProfileScreen() {
  const [personal, setPersonal] = useState(piMock);
  const [emergency, setEmergency] = useState(ecMock);
  const [editPersonal, setEditPersonal] = useState(false);
  const [editEmergency, setEditEmergency] = useState(false);
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  const statusLabel =
    enrollment.status === "activo"
      ? "Activo"
      : enrollment.status === "suspendido"
        ? "Suspendido"
        : "Vencido";

  return (
    <>
      <header className="flex items-center justify-between px-6 pb-2 pt-10">
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">Perfil de bailarín</span>
        <button className="flex size-10 items-center justify-center rounded-full bg-cream/60 text-olive ring-1 ring-olive/10">
          <Settings className="size-4" strokeWidth={1.5} />
        </button>
      </header>

      <section className="px-6 pt-6 text-center">
        <div className="mx-auto inline-block">
          <AvatarBadge size={96} />
        </div>
        <h1 className="mt-5 font-serif text-3xl italic text-olive">{user.fullName}</h1>
        <p className="mt-1 text-sm text-charcoal/60">{user.discipline}</p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ring-1 ${
              enrollment.status === "activo"
                ? "bg-olive/10 text-olive ring-olive/20"
                : enrollment.status === "suspendido"
                  ? "bg-gold/15 text-gold ring-gold/30"
                  : "bg-charcoal/8 text-charcoal/65 ring-charcoal/15"
            }`}
          >
            <span className="size-1.5 rounded-full bg-current" />
            Inscripción {statusLabel}
          </span>
          <Chip>Vigente hasta {enrollment.validUntil}</Chip>
        </div>
        <div className="mt-3 flex items-center justify-center gap-2">
          <Chip tone="gold">{user.level}</Chip>
          <Chip>En la comunidad desde {user.joinedYear}</Chip>
        </div>
        <LaurelMark className="mx-auto mt-3 h-3 w-20 text-gold/50" />
      </section>

      <section className="mt-10 px-6">
        <div className="mb-3 flex items-end justify-between">
          <SectionHeader eyebrow="Información personal" />
          <button
            onClick={() => setEditPersonal((v) => !v)}
            className="inline-flex items-center gap-1 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive"
          >
            {editPersonal ? <Check className="size-3" /> : <Pencil className="size-3" />}
            {editPersonal ? "Guardar" : "Editar"}
          </button>
        </div>
        <PremiumCard className="space-y-3 bg-cream/30">
          <Field
            label="Nombre completo"
            value={personal.fullName}
            editing={editPersonal}
            onChange={(v) => setPersonal({ ...personal, fullName: v })}
          />
          <Field
            label="Email"
            value={personal.email}
            editing={editPersonal}
            type="email"
            onChange={(v) => setPersonal({ ...personal, email: v })}
          />
          <Field
            label="Teléfono"
            value={personal.phone}
            editing={editPersonal}
            type="tel"
            onChange={(v) => setPersonal({ ...personal, phone: v })}
          />
          <Field
            label="Fecha de nacimiento"
            value={personal.birthdate}
            editing={editPersonal}
            type="date"
            onChange={(v) => setPersonal({ ...personal, birthdate: v })}
          />
        </PremiumCard>
      </section>

      <section className="mt-10 px-6">
        <PremiumCard className="bg-cream/30">
          <button
            onClick={() => setEmergencyOpen((v) => !v)}
            className="flex w-full items-center justify-between"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              Contacto de emergencia
            </span>
            <ChevronDown
              className={`size-4 text-olive/60 transition-transform ${emergencyOpen ? "rotate-180" : ""}`}
              strokeWidth={1.5}
            />
          </button>
          {emergencyOpen ? (
            <div className="mt-4 space-y-3 border-t border-olive/10 pt-4">
              <div className="flex justify-end">
                <button
                  onClick={() => setEditEmergency((v) => !v)}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive"
                >
                  {editEmergency ? <Check className="size-3" /> : <Pencil className="size-3" />}
                  {editEmergency ? "Guardar" : "Editar"}
                </button>
              </div>
          <Field
            label="Nombre"
            value={emergency.name}
            editing={editEmergency}
            onChange={(v) => setEmergency({ ...emergency, name: v })}
          />
          <Field
            label="Relación"
            value={emergency.relation}
            editing={editEmergency}
            onChange={(v) => setEmergency({ ...emergency, relation: v })}
          />
          <Field
            label="Teléfono"
            value={emergency.phone}
            editing={editEmergency}
            type="tel"
            onChange={(v) => setEmergency({ ...emergency, phone: v })}
          />
            </div>
          ) : null}
        </PremiumCard>
      </section>

      <section className="mt-10 px-6">
        <SectionHeader eyebrow="Tu identidad en pista" />
        <PremiumCard className="space-y-4 bg-cream/30">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Estilos que bailas</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {Array.from(new Set(classes.map((c) => c.discipline))).map((d) => (
                <Chip key={d} tone="ivory">{d}</Chip>
              ))}
            </div>
          </div>
        </PremiumCard>
      </section>

      <section className="mt-10 px-6">
        <Link to="/progreso" className="block transition-transform active:scale-[0.99]">
          <PremiumCard className="flex items-center gap-4 bg-cream/30">
            <span className="grid size-12 place-items-center rounded-full bg-olive/10 text-olive">
              <TrendingUp className="size-5" strokeWidth={1.5} />
            </span>
            <div className="flex-1">
              <p className="font-serif text-lg italic text-olive">Tu evolución</p>
              <p className="text-xs text-charcoal/60">Pensum, objetivos y avance por estilo</p>
            </div>
            <ChevronRight className="size-4 text-charcoal/40" />
          </PremiumCard>
        </Link>
      </section>
{/* 
      <section className="mt-10 px-6">
        <SectionHeader eyebrow="Insignias del camino" />
        <div className="grid grid-cols-3 gap-3">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`flex flex-col items-center rounded-2xl p-3 text-center ring-1 transition ${
                b.earned ? "bg-cream/40 ring-olive/8" : "bg-ivory ring-olive/8 opacity-55"
              }`}
            >
              <div
                className={`flex size-12 items-center justify-center rounded-full ${
                  b.earned ? "bg-gold/20 ring-1 ring-gold/30" : "bg-cream ring-1 ring-olive/10"
                }`}
              >
                <LaurelMark className={`h-2.5 w-8 ${b.earned ? "text-olive" : "text-charcoal/30"}`} />
              </div>
              <p className="mt-2 font-serif text-sm italic leading-tight text-olive">{b.name}</p>
              <p className="text-[9px] uppercase tracking-[0.18em] text-charcoal/45">{b.detail}</p>
            </div>
          ))}
        </div>
      </section> */}

      <section className="mt-10 px-6">
        <SectionHeader eyebrow="Tu espacio personal" />
        <PremiumCard className="space-y-1 bg-cream/30 p-2">
          <RowAction icon={<Bell className="size-4" strokeWidth={1.5} />} label="Avisos de la comunidad" />
          <RowAction icon={<Settings className="size-4" strokeWidth={1.5} />} label="Mis preferencias" />
          <Link to="/" className="flex items-center justify-between rounded-2xl px-4 py-3 transition-colors hover:bg-ivory">
            <div className="flex items-center gap-3 text-charcoal/80">
              <LogOut className="size-4" strokeWidth={1.5} />
              <span className="text-sm">Cerrar sesión</span>
            </div>
            <ChevronRight className="size-4 text-charcoal/30" />
          </Link>
        </PremiumCard>
      </section>

      <section className="mt-10 px-6">
        <SectionHeader eyebrow="Momentos que celebras" />
        <div className="space-y-2">
          {achievements.map((a) => (
            <PremiumCard key={a.id} className="flex items-center gap-4 bg-cream/30">
              <div className="flex size-12 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/25">
                <LaurelMark className="h-2.5 w-8 text-olive" />
              </div>
              <div className="flex-1">
                <p className="font-serif text-lg italic text-olive">{a.title}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold">{a.year}</p>
              </div>
              <ChevronRight className="size-4 text-charcoal/30" />
            </PremiumCard>
          ))}
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  value,
  editing,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  editing: boolean;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <p className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
        {label}
      </p>
      {editing ? (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-w-0 flex-1 rounded-md bg-ivory px-2 py-1 text-right font-serif text-sm italic text-olive ring-1 ring-olive/15 focus:outline-none focus:ring-gold/50"
        />
      ) : (
        <p className="min-w-0 flex-1 truncate text-right font-serif text-sm italic text-olive">
          {value}
        </p>
      )}
    </div>
  );
}

function RowAction({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="flex w-full items-center justify-between rounded-2xl px-4 py-3 transition-colors hover:bg-ivory">
      <div className="flex items-center gap-3 text-charcoal/80">
        {icon}
        <span className="text-sm">{label}</span>
      </div>
      <ChevronRight className="size-4 text-charcoal/30" />
    </button>
  );
}
