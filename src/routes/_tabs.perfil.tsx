import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, type ReactNode } from "react";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  Check,
  LogOut,
  Pencil,
  Settings,
} from "lucide-react";

import { AvatarBadge } from "@/components/ceres/Avatar";
import { PremiumCard } from "@/components/ceres/Card";
import { SectionHeader } from "@/components/ceres/SectionHeader";
import {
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

export function ProfileScreen() {
  const [personal, setPersonal] = useState(piMock);
  const [emergency, setEmergency] = useState(ecMock);
  const [editPersonal, setEditPersonal] = useState(false);
  const [editEmergency, setEditEmergency] = useState(false);
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  const disciplines = useMemo(() => {
    return Array.from(new Set(classes.map((c) => c.discipline)));
  }, []);

  const primaryDiscipline = disciplines[0] ?? user.discipline ?? "Salsa Cubana";

  const statusLabel =
    enrollment.status === "activo"
      ? "Activo"
      : enrollment.status === "suspendido"
        ? "Suspendido"
        : "Vencido";

  const statusTone =
    enrollment.status === "activo"
      ? "dark"
      : enrollment.status === "suspendido"
        ? "gold"
        : "muted";

  return (
    <>
      <section className="px-6 pt-4 text-center">
        <div className="mx-auto inline-flex items-center justify-center">
          <AvatarBadge size={60} />
        </div>

        <h1 className="mt-2 font-serif text-2xl italic text-olive">
          {user.fullName}
        </h1>

        <p className="text-sm text-charcoal/60">
          {user.discipline ?? primaryDiscipline}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <StatusPill tone={statusTone}>
            ● Inscripción {statusLabel}
          </StatusPill>
        </div>

        <p className="mt-2 text-[11px] tracking-[0.16em] text-charcoal/55">
          Nivel {user.level} · Miembro desde {user.joinedYear}
        </p>
      </section>

      <section className="mt-6 px-6">
        <div className="mb-2 flex items-end justify-between">
          <SectionHeader eyebrow="Información personal" />
          <button
            type="button"
            onClick={() => setEditPersonal((v) => !v)}
            className="inline-flex items-center gap-1 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive"
          >
            {editPersonal ? <Check className="size-3" /> : <Pencil className="size-3" />}
            {editPersonal ? "Guardar" : "Editar"}
          </button>
        </div>

        <PremiumCard className="overflow-hidden bg-cream/30 p-4">
          <div className="flex flex-col gap-3">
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
            <div className="grid grid-cols-2 gap-4">
              <Field
                label="Teléfono"
                value={personal.phone}
                editing={editPersonal}
                type="tel"
                onChange={(v) => setPersonal({ ...personal, phone: v })}
              />
              <Field
                label="Nacimiento"
                value={personal.birthdate}
                editing={editPersonal}
                type="date"
                onChange={(v) => setPersonal({ ...personal, birthdate: v })}
              />
            </div>
          </div>
        </PremiumCard>
      </section>

      <section className="mt-6 px-6">
        <PremiumCard className="overflow-hidden bg-cream/30 p-0">
          <button
            type="button"
            onClick={() => setEmergencyOpen((v) => !v)}
            className="flex w-full items-center justify-between px-4 py-3 text-left"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Contacto de emergencia
              </p>
            </div>

            <div className="ml-4 flex items-center gap-3">
              <span className="hidden max-w-[7rem] truncate text-sm text-charcoal/60 sm:block">
                {emergencyOpen
                  ? emergency.name || "Configurar"
                  : emergency.name
                    ? "Registrado"
                    : "No configurado"}
              </span>
              <ChevronDown
                className={`size-4 text-olive/60 transition-transform ${
                  emergencyOpen ? "rotate-180" : ""
                }`}
                strokeWidth={1.5}
              />
            </div>
          </button>

          {emergencyOpen ? (
            <div className="border-t border-olive/10 px-4 py-3 bg-cream/10">
              <div className="mb-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => setEditEmergency((v) => !v)}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive"
                >
                  {editEmergency ? <Check className="size-3" /> : <Pencil className="size-3" />}
                  {editEmergency ? "Guardar" : "Editar"}
                </button>
              </div>

              <div className="flex flex-col gap-3">
                <Field
                  label="Nombre"
                  value={emergency.name}
                  editing={editEmergency}
                  onChange={(v) => setEmergency({ ...emergency, name: v })}
                />
                <div className="grid grid-cols-2 gap-4">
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
              </div>
            </div>
          ) : null}
        </PremiumCard>
      </section>

      <section className="mt-6 px-6">
        <SectionHeader eyebrow="Tu identidad en pista" />
        <PremiumCard className="space-y-3 bg-cream/30 p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                Tu repertorio
              </p>
            </div>

 

          <StatusPill tone='dark'>
            {user.level}
          </StatusPill>

          </div>

          <div className="flex flex-wrap gap-2">
            {disciplines.map((discipline, index) => (
              <MiniTag
                key={discipline}
                active={index === 0}
              >
                {discipline}
              </MiniTag>
            ))}
          </div>
        </PremiumCard>
      </section>

      <section className="mt-6 px-6 pb-6">
        <SectionHeader eyebrow="Configuración" />
        <PremiumCard className="overflow-hidden bg-cream/30 p-0">
          <div className="divide-y divide-olive/8">
            <RowAction
              icon={<Bell className="size-4" strokeWidth={1.5} />}
              label="Avisos de la comunidad"
              description="Actualizaciones y recordatorios"
            />
            <RowAction
              icon={<Settings className="size-4" strokeWidth={1.5} />}
              label="Mis preferencias"
              description="Ajustes de experiencia"
            />
            <Link
              to="/"
              className="flex items-center justify-between px-4 py-3 transition-colors hover:bg-ivory/60"
            >
              <div className="flex items-center gap-3 text-charcoal/80">
                <LogOut className="size-4" strokeWidth={1.5} />
                <div>
                  <span className="block text-sm">Cerrar sesión</span>
                </div>
              </div>
              <ChevronRight className="size-4 text-charcoal/30" />
            </Link>
          </div>
        </PremiumCard>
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
    <div className="space-y-1">
      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold/80">
        {label}
      </p>

      {editing ? (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-olive/10 bg-ivory px-3 py-1.5 text-[14px] text-olive ring-0 outline-none transition focus:border-gold/50"
        />
      ) : (
        <p className="text-[14px] font-medium text-olive truncate">
          {value}
        </p>
      )}
    </div>
  );
}

function StatusPill({
  children,
  tone = "olive",
}: {
  children: ReactNode;
  tone?: "olive" | "gold" | "muted" | "gold_light" | "light" | "dark";
}) {
  const styles = {
    olive: "bg-olive/10 text-olive ring-olive/15",
    gold: "bg-gold/12 text-gold ring-gold/20",
    muted: "bg-charcoal/8 text-charcoal/60 ring-charcoal/10",
    gold_light: "bg-gold/15 text-white border-gold/30",
    light: "bg-olive text-ivory border-olive",
    dark: "bg-gold text-white border-gold",
  }[tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ring-1 ${styles}`}
    >
      {children}
    </span>
  );
}

function MetaPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-olive/10 bg-cream/50 px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-charcoal/65">
      {children}
    </span>
  );
}

function MiniTag({
  children,
  active = false,
}: {
  children: ReactNode;
  active?: boolean;
}) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ring-1",
        active
          ? "bg-gold/12 text-gold ring-gold/20"
          : "bg-ivory text-charcoal/70 ring-olive/10",
      ].join(" ")}
    >
      {children}
    </span>
  );
}

function RowAction({
  icon,
  label,
  description,
}: {
  icon: ReactNode;
  label: string;
  description: string;
}) {
  return (
    <button
      type="button"
      className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-ivory/60"
    >
      <div className="flex items-center gap-3 text-charcoal/80">
        <div className="text-olive/75">{icon}</div>
        <div>
          <span className="block text-sm">{label}</span>
          <span className="block text-[11px] text-charcoal/45">{description}</span>
        </div>
      </div>
      <ChevronRight className="size-4 text-charcoal/30" />
    </button>
  );
}