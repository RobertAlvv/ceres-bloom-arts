// import { createFileRoute, Link } from "@tanstack/react-router";
// import { useMemo, useState, type ReactNode } from "react";
// import {
//   Bell,
//   ChevronDown,
//   ChevronRight,
//   Check,
//   LogOut,
//   Pencil,
//   Settings,
//   CreditCard,
// } from "lucide-react";

// import { AvatarBadge } from "@/components/ceres/Avatar";
// import { PremiumCard } from "@/components/ceres/Card";
// import { SectionHeader } from "@/components/ceres/SectionHeader";
// import {
//   classes,
//   emergencyContact as ecMock,
//   enrollment,
//   personalInfo as piMock,
//   user,
// } from "@/lib/mock/data";

// export const Route = createFileRoute("/_tabs/perfil")({
//   head: () => ({
//     meta: [
//       { title: "Perfil — CERES Arts Company" },
//       { name: "description", content: "Tu perfil de CERES, trayectoria y logros." },
//     ],
//   }),
//   component: ProfileScreen,
// });

// const membership = {
//   plan: "Intermedio",
//   nextPayment: "15 Agosto 2026",
//   hasPendingPayment: false,
// };

// export function ProfileScreen() {
//   const [personal, setPersonal] = useState(piMock);
//   const [emergency, setEmergency] = useState(ecMock);
//   const [editPersonal, setEditPersonal] = useState(false);
//   const [editEmergency, setEditEmergency] = useState(false);
//   const [emergencyOpen, setEmergencyOpen] = useState(false);

//   const disciplines = useMemo(() => {
//     return Array.from(new Set(classes.map((c) => c.discipline)));
//   }, []);

//   const primaryDiscipline = disciplines[0] ?? user.discipline ?? "Salsa Cubana";

//   const statusLabel =
//     enrollment.status === "activo"
//       ? "Activo"
//       : enrollment.status === "suspendido"
//         ? "Suspendido"
//         : "Vencido";

//   const statusTone =
//     enrollment.status === "activo"
//       ? "dark"
//       : enrollment.status === "suspendido"
//         ? "gold"
//         : "muted";

//   return (
//     <>
//       <section className="px-6 pt-4 text-center">
//         <div className="mx-auto inline-flex items-center justify-center">
//           <AvatarBadge size={60} />
//         </div>

//         <h1 className="mt-2 font-serif text-2xl italic text-olive">
//           {user.fullName}
//         </h1>

//         <p className="text-sm text-charcoal/60">
//           {user.discipline ?? primaryDiscipline}
//         </p>

//         <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
//           <StatusPill tone={statusTone}>
//             ● Inscripción {statusLabel}
//           </StatusPill>
//         </div>

//         <p className="mt-2 text-[11px] tracking-[0.16em] text-charcoal/55">
//           Nivel {user.level} · Miembro desde {user.joinedYear}
//         </p>
//       </section>

//       <section className="mt-6 px-6">
//   <SectionHeader eyebrow="Membresía" />

//   <PremiumCard className="overflow-hidden bg-cream/30 p-0">

//     <div className="p-4">

//       <div className="flex items-start justify-between">

//         <div>

//           <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
//             Plan
//           </p>

//           <p className="mt-1 text-lg font-medium text-olive">
//             {membership.plan}
//           </p>

//         </div>

//         <StatusPill tone={statusTone}>
//           {statusLabel}
//         </StatusPill>

//       </div>

//       <div className="mt-5">

//         <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
//           Próximo pago
//         </p>

//         <p className="mt-1 text-sm text-charcoal">
//           {membership.nextPayment}
//         </p>

//       </div>

//     </div>

//     <Link
//       to="/pagos"
//       className="flex items-center justify-between border-t border-olive/10 px-4 py-4 transition-colors hover:bg-ivory/60"
//     >
//       <div className="flex items-center gap-3">

//         <CreditCard
//           className="size-4 text-olive/70"
//           strokeWidth={1.5}
//         />

//         <div>

//           <p className="text-sm text-charcoal">
//             Historial de pagos
//           </p>

//           <p className="text-[11px] text-charcoal/45">
//             Facturas y pagos realizados
//           </p>

//         </div>

//       </div>

//       <ChevronRight
//         className="size-4 text-charcoal/30"
//       />

//     </Link>

//   </PremiumCard>

// </section>

//       <section className="mt-6 px-6">
//         <div className="mb-2 flex items-end justify-between">
//           <SectionHeader eyebrow="Información personal" />
//           <button
//             type="button"
//             onClick={() => setEditPersonal((v) => !v)}
//             className="inline-flex items-center gap-1 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive"
//           >
//             {editPersonal ? <Check className="size-3" /> : <Pencil className="size-3" />}
//             {editPersonal ? "Guardar" : "Editar"}
//           </button>
//         </div>

//         <PremiumCard className="overflow-hidden bg-cream/30 p-4">
//           <div className="flex flex-col gap-3">
//             <Field
//               label="Nombre completo"
//               value={personal.fullName}
//               editing={editPersonal}
//               onChange={(v) => setPersonal({ ...personal, fullName: v })}
//             />
//             <Field
//               label="Email"
//               value={personal.email}
//               editing={editPersonal}
//               type="email"
//               onChange={(v) => setPersonal({ ...personal, email: v })}
//             />
//             <div className="grid grid-cols-2 gap-4">
//               <Field
//                 label="Teléfono"
//                 value={personal.phone}
//                 editing={editPersonal}
//                 type="tel"
//                 onChange={(v) => setPersonal({ ...personal, phone: v })}
//               />
//               <Field
//                 label="Nacimiento"
//                 value={personal.birthdate}
//                 editing={editPersonal}
//                 type="date"
//                 onChange={(v) => setPersonal({ ...personal, birthdate: v })}
//               />
//             </div>
//           </div>
//         </PremiumCard>
//       </section>

//       <section className="mt-6 px-6">
//         <PremiumCard className="overflow-hidden bg-cream/30 p-0">
//           <button
//             type="button"
//             onClick={() => setEmergencyOpen((v) => !v)}
//             className="flex w-full items-center justify-between px-4 py-3 text-left"
//           >
//             <div className="min-w-0">
//               <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
//                 Contacto de emergencia
//               </p>
//             </div>

//             <div className="ml-4 flex items-center gap-3">
//               <span className="hidden max-w-[7rem] truncate text-sm text-charcoal/60 sm:block">
//                 {emergencyOpen
//                   ? emergency.name || "Configurar"
//                   : emergency.name
//                     ? "Registrado"
//                     : "No configurado"}
//               </span>
//               <ChevronDown
//                 className={`size-4 text-olive/60 transition-transform ${
//                   emergencyOpen ? "rotate-180" : ""
//                 }`}
//                 strokeWidth={1.5}
//               />
//             </div>
//           </button>

//           {emergencyOpen ? (
//             <div className="border-t border-olive/10 px-4 py-3 bg-cream/10">
//               <div className="mb-3 flex justify-end">
//                 <button
//                   type="button"
//                   onClick={() => setEditEmergency((v) => !v)}
//                   className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive"
//                 >
//                   {editEmergency ? <Check className="size-3" /> : <Pencil className="size-3" />}
//                   {editEmergency ? "Guardar" : "Editar"}
//                 </button>
//               </div>

//               <div className="flex flex-col gap-3">
//                 <Field
//                   label="Nombre"
//                   value={emergency.name}
//                   editing={editEmergency}
//                   onChange={(v) => setEmergency({ ...emergency, name: v })}
//                 />
//                 <div className="grid grid-cols-2 gap-4">
//                   <Field
//                     label="Relación"
//                     value={emergency.relation}
//                     editing={editEmergency}
//                     onChange={(v) => setEmergency({ ...emergency, relation: v })}
//                   />
//                   <Field
//                     label="Teléfono"
//                     value={emergency.phone}
//                     editing={editEmergency}
//                     type="tel"
//                     onChange={(v) => setEmergency({ ...emergency, phone: v })}
//                   />
//                 </div>
//               </div>
//             </div>
//           ) : null}
//         </PremiumCard>
//       </section>

//       <section className="mt-6 px-6">
//         <SectionHeader eyebrow="Tu identidad en pista" />
//         <PremiumCard className="space-y-3 bg-cream/30 p-4">
//           <div className="flex items-start justify-between gap-4">
//             <div className="min-w-0">
//               <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
//                 Tu repertorio
//               </p>
//             </div>

 

//           <StatusPill tone='dark'>
//             {user.level}
//           </StatusPill>

//           </div>

//           <div className="flex flex-wrap gap-2">
//             {disciplines.map((discipline, index) => (
//               <MiniTag
//                 key={discipline}
//                 active={index === 0}
//               >
//                 {discipline}
//               </MiniTag>
//             ))}
//           </div>
//         </PremiumCard>
//       </section>

//       <section className="mt-6 px-6 pb-6">
//         <SectionHeader eyebrow="Configuración" />
//         <PremiumCard className="overflow-hidden bg-cream/30 p-0">
//           <div className="divide-y divide-olive/8">
//             <RowAction
//               icon={<Bell className="size-4" strokeWidth={1.5} />}
//               label="Avisos de la comunidad"
//               description="Actualizaciones y recordatorios"
//             />
//             <RowAction
//               icon={<Settings className="size-4" strokeWidth={1.5} />}
//               label="Mis preferencias"
//               description="Ajustes de experiencia"
//             />
//             <Link
//               to="/"
//               className="flex items-center justify-between px-4 py-3 transition-colors hover:bg-ivory/60"
//             >
//               <div className="flex items-center gap-3 text-charcoal/80">
//                 <LogOut className="size-4" strokeWidth={1.5} />
//                 <div>
//                   <span className="block text-sm">Cerrar sesión</span>
//                 </div>
//               </div>
//               <ChevronRight className="size-4 text-charcoal/30" />
//             </Link>
//           </div>
//         </PremiumCard>
//       </section>
//     </>
//   );
// }

// function Field({
//   label,
//   value,
//   editing,
//   onChange,
//   type = "text",
// }: {
//   label: string;
//   value: string;
//   editing: boolean;
//   onChange: (v: string) => void;
//   type?: string;
// }) {
//   return (
//     <div className="space-y-1">
//       <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold/80">
//         {label}
//       </p>

//       {editing ? (
//         <input
//           type={type}
//           value={value}
//           onChange={(e) => onChange(e.target.value)}
//           className="w-full rounded-xl border border-olive/10 bg-ivory px-3 py-1.5 text-[14px] text-olive ring-0 outline-none transition focus:border-gold/50"
//         />
//       ) : (
//         <p className="text-[14px] font-medium text-olive truncate">
//           {value}
//         </p>
//       )}
//     </div>
//   );
// }

// function StatusPill({
//   children,
//   tone = "olive",
// }: {
//   children: ReactNode;
//   tone?: "olive" | "gold" | "muted" | "gold_light" | "light" | "dark";
// }) {
//   const styles = {
//     olive: "bg-olive/10 text-olive ring-olive/15",
//     gold: "bg-gold/12 text-gold ring-gold/20",
//     muted: "bg-charcoal/8 text-charcoal/60 ring-charcoal/10",
//     gold_light: "bg-gold/15 text-white border-gold/30",
//     light: "bg-olive text-ivory border-olive",
//     dark: "bg-gold text-white border-gold",
//   }[tone];

//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ring-1 ${styles}`}
//     >
//       {children}
//     </span>
//   );
// }

// function MetaPill({ children }: { children: ReactNode }) {
//   return (
//     <span className="inline-flex items-center rounded-full border border-olive/10 bg-cream/50 px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-charcoal/65">
//       {children}
//     </span>
//   );
// }

// function MiniTag({
//   children,
//   active = false,
// }: {
//   children: ReactNode;
//   active?: boolean;
// }) {
//   return (
//     <span
//       className={[
//         "inline-flex items-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ring-1",
//         active
//           ? "bg-gold/12 text-gold ring-gold/20"
//           : "bg-ivory text-charcoal/70 ring-olive/10",
//       ].join(" ")}
//     >
//       {children}
//     </span>
//   );
// }

// function RowAction({
//   icon,
//   label,
//   description,
// }: {
//   icon: ReactNode;
//   label: string;
//   description: string;
// }) {
//   return (
//     <button
//       type="button"
//       className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-ivory/60"
//     >
//       <div className="flex items-center gap-3 text-charcoal/80">
//         <div className="text-olive/75">{icon}</div>
//         <div>
//           <span className="block text-sm">{label}</span>
//           <span className="block text-[11px] text-charcoal/45">{description}</span>
//         </div>
//       </div>
//       <ChevronRight className="size-4 text-charcoal/30" />
//     </button>
//   );
// }

import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  Check,
  LogOut,
  Pencil,
  Settings,
  CreditCard,
  ArrowRight,
  Home,
  Route as RouteIcon,
  CalendarHeart,
  User,
  X,
  Plus,
  ShieldCheck,
  Receipt,
  Calendar,
} from "lucide-react";

// ---- Mock data (inline for self-containment) ----
const user = {
  fullName: "Elena Marchetti",
  initials: "EM",
  discipline: "Salsa Cubana · Bachata",
  level: "Intermedio",
  joinedYear: 2023,
};

const enrollment = { status: "activo" as "activo" | "suspendido" | "vencido" };

const piMock = {
  fullName: "Elena Marchetti",
  email: "elena.marchetti@correo.com",
  phone: "+34 612 884 770",
  birthdate: "1995-04-12",
};

const ecMock = { name: "Marco Marchetti", relation: "Hermano", phone: "+34 600 112 233" };

const classes = [
  { discipline: "Salsa Cubana" },
  { discipline: "Salsa On1" },
  { discipline: "Bachata" },
  { discipline: "Merengue" },
];

const membership = {
  plan: "Intermedio",
  nextPayment: "15 Agosto 2026",
  amount: "€45",
  hasPendingPayment: false,
};

export const Route = createFileRoute("/_tabs/perfil")({
  head: () => ({
    meta: [
      { title: "Perfil — CERES Arts Company" },
      { name: "description", content: "Tu perfil de CERES, membresía y trayectoria." },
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
  const [payOpen, setPayOpen] = useState(false);

  const disciplines = useMemo(
    () => Array.from(new Set(classes.map((c) => c.discipline))),
    [],
  );

  const statusLabel =
    enrollment.status === "activo"
      ? "Activo"
      : enrollment.status === "suspendido"
        ? "Suspendido"
        : "Vencido";

  return (
    <div className="min-h-screen bg-ivory pb-20 font-sans text-charcoal">
      <div className="mx-auto max-w-md px-5 pt-10">
        {/* ===== Header: identidad ===== */}
        <header className="flex flex-col items-center text-center">
          <div className="relative">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[oklch(0.9_0.02_85)] font-serif text-2xl italic text-olive">
              {user.initials}
            </div>
            <span className="absolute bottom-1 right-1 h-3 w-3 rounded-full bg-olive ring-2 ring-ivory" />
          </div>
          <h1 className="mt-4 font-serif text-3xl italic leading-tight text-charcoal">
            {user.fullName}
          </h1>
          <p className="mt-1 text-sm text-charcoal/60">{user.discipline}</p>
          <p className="mt-3 text-xs tracking-wide text-charcoal/45">
            Nivel {user.level} · Miembro desde {user.joinedYear}
          </p>
        </header>

        {/* ===== MEMBRESÍA: card unificada premium ===== */}
        <section className="mt-10">
          <SectionHeader>Membresía</SectionHeader>
          <PremiumCard className="mt-3 overflow-hidden">
            <div className="flex items-start justify-between p-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                  Plan
                </p>
                <p className="mt-1 font-serif text-2xl italic text-charcoal">
                  {membership.plan}
                </p>
              </div>
              <StatusPill>● {statusLabel}</StatusPill>
            </div>

            <div className="border-t border-olive/10 px-5 py-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/50">
                Próximo pago
              </p>
              <p className="mt-1 text-[15px] text-charcoal">
                {membership.nextPayment}
                <span className="text-charcoal/50"> · {membership.amount}</span>
              </p>
            </div>

            <div className="px-5 pb-5">
              <button
                type="button"
                onClick={() => setPayOpen(true)}
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gold px-4 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_8px_24px_-12px_oklch(0.68_0.11_82/0.6)] transition hover:brightness-105 active:scale-[0.99]"
              >
                <CreditCard className="h-4 w-4" />
                {membership.hasPendingPayment ? "Pagar ahora" : "Gestionar pago"}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </button>

              <Link
                to="/pagos"
                className="mt-3 flex items-center justify-between rounded-xl px-1 py-2 text-[13px] text-charcoal/70 transition hover:text-olive"
              >
                <span>Historial de pagos</span>
                <ChevronRight className="h-4 w-4 opacity-60" />
              </Link>
            </div>
          </PremiumCard>
        </section>

        {/* ===== Información personal ===== */}
        <section className="mt-8">
          <div className="flex items-end justify-between">
            <SectionHeader>Información personal</SectionHeader>
            <button
              onClick={() => setEditPersonal((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] transition ${
                editPersonal ? "bg-olive/10 text-olive" : "text-olive hover:bg-olive/5"
              }`}
            >
              {editPersonal ? <Check className="h-3 w-3" /> : <Pencil className="h-3 w-3" />}
              {editPersonal ? "Guardar" : "Editar"}
            </button>
          </div>
          <PremiumCard className="mt-3 space-y-4 p-5">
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
              onChange={(v) => setPersonal({ ...personal, email: v })}
            />
            <div className="grid grid-cols-2 gap-4">
              <Field
                label="Teléfono"
                value={personal.phone}
                editing={editPersonal}
                onChange={(v) => setPersonal({ ...personal, phone: v })}
              />
              <Field
                label="Nacimiento"
                value={personal.birthdate}
                editing={editPersonal}
                onChange={(v) => setPersonal({ ...personal, birthdate: v })}
              />
            </div>
          </PremiumCard>
        </section>

        {/* ===== Contacto de emergencia ===== */}
        <section className="mt-6">
          <PremiumCard>
            <button
              onClick={() => setEmergencyOpen((v) => !v)}
              className="flex w-full items-center justify-between px-5 py-4 text-left"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                Contacto de emergencia
              </span>
              <span className="flex items-center gap-2 text-sm text-charcoal/70">
                {emergency.name ? "Registrado" : "No configurado"}
                <ChevronDown
                  className={`h-4 w-4 transition ${emergencyOpen ? "rotate-180" : ""}`}
                />
              </span>
            </button>
            {emergencyOpen && (
              <div className="border-t border-olive/10 p-5">
                <div className="mb-4 flex justify-end">
                  <button
                    onClick={() => setEditEmergency((v) => !v)}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] transition ${
                      editEmergency ? "bg-olive/10 text-olive" : "text-olive hover:bg-olive/5"
                    }`}
                  >
                    {editEmergency ? <Check className="h-3 w-3" /> : <Pencil className="h-3 w-3" />}
                    {editEmergency ? "Guardar" : "Editar"}
                  </button>
                </div>
                <div className="space-y-4">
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
                      onChange={(v) => setEmergency({ ...emergency, phone: v })}
                    />
                  </div>
                </div>
              </div>
            )}
          </PremiumCard>
        </section>

        {/* ===== Identidad en pista ===== */}
        <section className="mt-8">
          <SectionHeader>Tu identidad en pista</SectionHeader>
          <PremiumCard className="mt-3 p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                Tu repertorio
              </span>
              <span className="rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
                {user.level}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {disciplines.map((d, i) => (
                <MiniTag key={d} active={i === 0}>
                  {d}
                </MiniTag>
              ))}
            </div>
          </PremiumCard>
        </section>

        {/* ===== Configuración ===== */}
        <section className="mt-8">
          {/* <SectionHeader>Configuración</SectionHeader>
          <PremiumCard className="mt-3 divide-y divide-olive/10">
            <RowAction
              icon={<Bell className="h-4 w-4" />}
              label="Avisos de la comunidad"
              description="Actualizaciones y recordatorios"
            />
            <RowAction
              icon={<Settings className="h-4 w-4" />}
              label="Mis preferencias"
              description="Ajustes de experiencia"
            />
          </PremiumCard> */}

          {/* Cerrar sesión — separado del grupo, patrón iOS premium */}
          <button className="mx-auto mt-8 flex items-center gap-2 px-4 py-2 text-sm text-charcoal/55 transition hover:text-charcoal">
            <LogOut className="h-4 w-4" />
            Cerrar sesión
          </button>
        </section>
      </div>

     

      {/* ===== Modal de pago ===== */}
      <PaymentSheet open={payOpen} onClose={() => setPayOpen(false)} />
    </div>
  );
}

// ---- Payment modal ----
const paymentMethods = [
  { id: "visa", brand: "Visa", last4: "4242", exp: "08/28", primary: true },
  { id: "mc", brand: "Mastercard", last4: "1187", exp: "02/27", primary: false },
];

function PaymentSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [selected, setSelected] = useState(paymentMethods[0].id);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      {/* Backdrop */}
      <button
        aria-label="Cerrar"
        onClick={onClose}
        className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm animate-in fade-in"
      />

      {/* Sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pay-title"
        className="relative w-full max-w-md rounded-t-3xl bg-ivory shadow-[0_-20px_60px_-20px_oklch(0.32_0.04_110/0.35)] animate-in slide-in-from-bottom sm:rounded-3xl"
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 sm:hidden">
          <span className="h-1.5 w-10 rounded-full bg-charcoal/15" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
              Gestionar pago
            </p>
            <h3 id="pay-title" className="mt-1 font-serif text-2xl italic text-charcoal">
              Próximo cargo
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-charcoal/60 transition hover:bg-charcoal/5 hover:text-charcoal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Detalle del próximo pago */}
        <div className="mx-6 mt-5 rounded-2xl bg-white p-5 ring-1 ring-olive/10">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/50">
              Total
            </span>
            <span className="font-serif text-3xl italic text-charcoal">
              {membership.amount}
            </span>
          </div>
          <div className="mt-4 space-y-3 border-t border-olive/10 pt-4 text-[13px]">
            <DetailRow
              icon={<Calendar className="h-4 w-4" />}
              label="Fecha"
              value={membership.nextPayment}
            />
            <DetailRow
              icon={<Receipt className="h-4 w-4" />}
              label="Concepto"
              value={`Cuota mensual · Plan ${membership.plan}`}
            />
            <DetailRow
              icon={<ShieldCheck className="h-4 w-4" />}
              label="Renovación"
              value="Automática · cancelable"
            />
          </div>
        </div>

        {/* Métodos de pago */}
        <div className="px-6 pt-6">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              Método de pago
            </span>
            <button className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-olive transition hover:text-charcoal">
              <Plus className="h-3.5 w-3.5" />
              Añadir
            </button>
          </div>

          <div className="mt-3 space-y-2">
            {paymentMethods.map((m) => {
              const active = selected === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setSelected(m.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                    active
                      ? "border-gold bg-gold/5 shadow-[0_4px_16px_-10px_oklch(0.68_0.11_82/0.5)]"
                      : "border-olive/10 bg-white hover:border-olive/25"
                  }`}
                >
                  <span className="flex h-10 w-14 items-center justify-center rounded-lg bg-charcoal text-[11px] font-bold tracking-wider text-white">
                    {m.brand.slice(0, 4).toUpperCase()}
                  </span>
                  <div className="flex-1">
                    <p className="text-[14px] font-medium text-charcoal">
                      {m.brand} ···· {m.last4}
                    </p>
                    <p className="text-[12px] text-charcoal/55">
                      Vence {m.exp}
                      {m.primary && " · Predeterminada"}
                    </p>
                  </div>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border transition ${
                      active ? "border-gold bg-gold text-white" : "border-charcoal/25"
                    }`}
                  >
                    {active && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CTAs */}
        <div className="px-6 pb-8 pt-6">
          <button
            onClick={onClose}
            className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gold px-4 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_8px_24px_-12px_oklch(0.68_0.11_82/0.6)] transition hover:brightness-105 active:scale-[0.99]"
          >
            Confirmar pago de {membership.amount}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </button>
          <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-charcoal/50">
            <ShieldCheck className="h-3.5 w-3.5" />
            Pago cifrado · Stripe
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-2 text-charcoal/55">
        {icon}
        {label}
      </span>
      <span className="text-right text-charcoal">{value}</span>
    </div>
  );
}


// ---- Local components ----
function SectionHeader({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
      {children}
    </h2>
  );
}

function PremiumCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-3xl bg-white shadow-[0_1px_2px_oklch(0.32_0.04_110/0.04),0_8px_24px_-16px_oklch(0.32_0.04_110/0.15)] ring-1 ring-olive/5 ${className}`}
    >
      {children}
    </div>
  );
}

function StatusPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
      {children}
    </span>
  );
}

function MiniTag({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] ring-1 transition ${
        active
          ? "bg-gold/15 text-olive ring-gold/30"
          : "bg-transparent text-charcoal/70 ring-olive/15"
      }`}
    >
      {children}
    </span>
  );
}

function Field({
  label,
  value,
  editing,
  onChange,
}: {
  label: string;
  value: string;
  editing: boolean;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
        {label}
      </p>
      {editing ? (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-1 w-full rounded-xl border border-olive/15 bg-ivory px-3 py-1.5 text-[14px] text-charcoal outline-none transition focus:border-gold/60"
        />
      ) : (
        <p className="mt-1 text-[14px] text-charcoal">{value}</p>
      )}
    </div>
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
    <button className="flex w-full items-center justify-between px-5 py-4 text-left transition hover:bg-ivory/60">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory text-olive">
          {icon}
        </span>
        <div>
          <p className="text-[14px] font-medium text-charcoal">{label}</p>
          <p className="text-[12px] text-charcoal/55">{description}</p>
        </div>
      </div>
      <ChevronRight className="h-4 w-4 text-charcoal/40" />
    </button>
  );
}

function TabBar() {
  const tabs = [
    { icon: Home, label: "Inicio" },
    { icon: RouteIcon, label: "Ruta" },
    { icon: CalendarHeart, label: "Eventos" },
    { icon: User, label: "Perfil", active: true },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 border-t border-olive/10 bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex max-w-md items-center justify-around px-4 py-3">
        {tabs.map((t) => (
          <button
            key={t.label}
            className="flex flex-col items-center gap-1 text-[10px] font-medium uppercase tracking-[0.14em]"
          >
            <t.icon
              className={`h-5 w-5 ${t.active ? "text-charcoal" : "text-charcoal/50"}`}
              strokeWidth={1.5}
            />
            <span className={t.active ? "text-charcoal" : "text-charcoal/50"}>{t.label}</span>
            {t.active && <span className="h-1 w-1 rounded-full bg-gold" />}
          </button>
        ))}
      </div>
    </nav>
  );
}
