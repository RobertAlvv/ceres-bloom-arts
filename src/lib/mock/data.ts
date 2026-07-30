export type ClassItem = {
  id: string;
  title: string;
  teacher: string;
  level: "Iniciación" | "Intermedio" | "Avanzado" | "Performance";
  discipline: "Salsa Cubana" | "Salsa On1" | "Bachata" | "Merengue";
  studio: string;
  schedule: string;
  nextSession: string;
  description: string;
  objectives: string[];
  attendance: number;
  state?: string;
};

export type GamificationProfile = {
  totalXp: number;
  currentAttendanceStreak: number;
  bestAttendanceStreak: number;
  currentPracticeStreak: number;
  bestPracticeStreak: number;
  activeDiscipline: string;
  enrolledDisciplines: number;
  hasSeenPathTour: boolean;
  totalPracticesCompleted: number;
  totalClassesAttended: number;
  lastDisciplineSelected?: string;
  lastScrollPosition?: number;
};

export const gamificationProfile: GamificationProfile = {
  totalXp: 1240,
  currentAttendanceStreak: 7,
  bestAttendanceStreak: 18,
  currentPracticeStreak: 4,
  bestPracticeStreak: 12,
  activeDiscipline: "salsa-timba",
  enrolledDisciplines: 2,
  hasSeenPathTour: false,
  totalPracticesCompleted: 28,
  totalClassesAttended: 45,
  lastDisciplineSelected: undefined,
  lastScrollPosition: undefined,
};

export const user = {
  name: "Elena",
  fullName: "Elena Marchetti",
  tier: "Parte de la comunidad",
  discipline: "Salsa Cubana · Bachata",
  level: "Intermedio",
  joinedYear: 2023,
  attendance: 0.85,
  classesLeft: 12,
  streak: 7,
};

// Información personal editable del estudiante.
export const personalInfo = {
  fullName: "Elena Marchetti",
  email: "elena.marchetti@correo.com",
  phone: "+34 612 884 770",
  birthdate: "1995-04-12",
};

// Contacto de emergencia.
export const emergencyContact = {
  name: "Sofía Marchetti",
  relation: "Hermana",
  phone: "+34 612 990 145",
};

// Estado de inscripción del estudiante.
export type EnrollmentStatus = "activo" | "suspendido" | "vencido";
export const enrollment: {
  status: EnrollmentStatus;
  validUntil: string;
  plan: string;
} = {
  status: "activo",
  validUntil: "30 de noviembre, 2025",
  plan: "Membresía Trimestral",
};

// Próximos vencimientos de pago.
export type UpcomingPayment = {
  id: string;
  concept: string;
  amount: number;
  dueDate: string;
  daysUntil: number;
};
export const upcomingPayments: UpcomingPayment[] = [
  { id: "u1", concept: "Mensualidad Noviembre", amount: 180, dueDate: "30 de noviembre", daysUntil: 5 },
  { id: "u2", concept: "Taller · Musicalidad", amount: 45, dueDate: "08 de noviembre", daysUntil: 14 },
  { id: "u3", concept: "Mensualidad Diciembre", amount: 180, dueDate: "30 de diciembre", daysUntil: 35 },
];

// Historial de pagos realizados.
export type PaymentRecord = {
  id: string;
  concept: string;
  amount: number;
  date: string;
  status?: "pagado" | "pendiente" | "vencido";
};
export const paymentHistory: PaymentRecord[] = [
  { id: "p1", concept: "Mensualidad Junio", amount: 2000, date: "01 de noviembre, 2025", status: "vencido" },
  { id: "p2", concept: "Taller · Musicalidad", amount: 45, date: "15 de octubre, 2025", status: "vencido" },
  { id: "p3", concept: "Mensualidad Octubre", amount: 180, date: "01 de octubre, 2025", status: "pagado" },
  { id: "p4", concept: "Social de Verano", amount: 25, date: "28 de septiembre, 2025", status: "pagado" },
  { id: "p5", concept: "Mensualidad Septiembre", amount: 180, date: "01 de septiembre, 2025", status: "pagado" },
  { id: "p6", concept: "Circuito · Ceres Fit", amount: 60, date: "18 de agosto, 2025", status: "pagado" },
  { id: "p7", concept: "Mensualidad Agosto", amount: 180, date: "01 de agosto, 2025", status: "pagado" },
];

// Próximas sesiones individuales del estudiante.
export type UpcomingSession = {
  id: string;
  day: string;
  date: string;
  classTitle: string;
  studio: string;
  time: string;
};
export const upcomingSessions: UpcomingSession[] = [
  { id: "us1", day: "Hoy", date: "29 oct", classTitle: "Timba — Salsa Cubana", studio: "Salón Habana", time: "19:30" },
  { id: "us2", day: "Mañana", date: "30 oct", classTitle: "Salsa On1 · LA Style", studio: "Salón Tropical", time: "20:00" },
  { id: "us3", day: "Mié", date: "31 oct", classTitle: "Merengue Social", studio: "Salón Habana", time: "18:30" },
  { id: "us4", day: "Sáb", date: "02 nov", classTitle: "Bachata Moderna", studio: "Salón Caribe", time: "18:00" },
  { id: "us5", day: "Lun", date: "04 nov", classTitle: "Timba — Salsa Cubana", studio: "Salón Habana", time: "19:30" },
];

// Registro sesión por sesión para la pestaña Asistencia.
export type AttendanceLogItem = {
  id: string;
  date: string;
  classTitle: string;
  status: "present" | "absent";
};
export const attendanceLog: AttendanceLogItem[] = [
  { id: "a1", date: "29 oct", classTitle: "Timba — Salsa Cubana", status: "present" },
  { id: "a2", date: "28 oct", classTitle: "Salsa On1 · LA Style", status: "present" },
  { id: "a3", date: "26 oct", classTitle: "Bachata Moderna", status: "present" },
  { id: "a4", date: "24 oct", classTitle: "Merengue Social", status: "absent" },
  { id: "a5", date: "22 oct", classTitle: "Timba — Salsa Cubana", status: "present" },
  { id: "a6", date: "21 oct", classTitle: "Salsa On1 · LA Style", status: "present" },
  { id: "a7", date: "19 oct", classTitle: "Bachata Moderna", status: "present" },
  { id: "a8", date: "17 oct", classTitle: "Merengue Social", status: "present" },
  { id: "a9", date: "15 oct", classTitle: "Timba — Salsa Cubana", status: "absent" },
  { id: "a10", date: "14 oct", classTitle: "Salsa On1 · LA Style", status: "present" },
];

// Evolución semanal de asistencia.
export const weeklyAttendanceTrend: { week: string; pct: number }[] = [
  { week: "S 38", pct: 0.6 },
  { week: "S 39", pct: 0.75 },
  { week: "S 40", pct: 0.8 },
  { week: "S 41", pct: 0.7 },
  { week: "S 42", pct: 0.9 },
  { week: "S 43", pct: 0.85 },
];

// Historial de sesiones completadas (para pestaña Historial).
export type SessionHistoryItem = {
  id: string;
  date: string;
  classTitle: string;
  focus: string;
};
export const sessionHistory: SessionHistoryItem[] = [
  { id: "s1", date: "29 oct, 2025", classTitle: "Timba — Salsa Cubana", focus: "Casino en pareja · cambios de mano" },
  { id: "s2", date: "28 oct, 2025", classTitle: "Salsa On1 · LA Style", focus: "Cross Body Lead con doble giro" },
  { id: "s3", date: "26 oct, 2025", classTitle: "Bachata Moderna", focus: "Conexión y trabajo de peso" },
  { id: "s4", date: "22 oct, 2025", classTitle: "Timba — Salsa Cubana", focus: "Desplazamientos circulares" },
  { id: "s5", date: "21 oct, 2025", classTitle: "Salsa On1 · LA Style", focus: "Técnica de conducción y marca" },
  { id: "s6", date: "19 oct, 2025", classTitle: "Bachata Moderna", focus: "Styling de torso y brazos" },
  { id: "s7", date: "17 oct, 2025", classTitle: "Merengue Social", focus: "Coordinación rítmica sostenida" },
  { id: "s8", date: "14 oct, 2025", classTitle: "Salsa On1 · LA Style", focus: "Giros combinados con timing" },
];

// Pensum académico estructurado: disciplina → nivel → subnivel → objetivos.
export type PensumObjective = {
  text: string;
  status: "done" | "in-progress" | "pending";
  autoComplete: boolean; // true = se marca por asistencia/evaluación; false = requiere acción del estudiante
};
export type PensumSublevel = {
  name: string;
  objectives: PensumObjective[];
};
export type PensumLevel = {
  name: string;
  current: boolean;
  sublevels: PensumSublevel[];
};
export type PensumDiscipline = {
  discipline: string;
  levels: PensumLevel[];
};

export const pensum: PensumDiscipline[] = [
  {
    discipline: "Salsa Cubana",
    levels: [
      {
        name: "Intermedio",
        current: true,
        sublevels: [
          {
            name: "Subnivel I · Fundamentos avanzados",
            objectives: [
              { text: "Casino en pareja consistente", status: "done", autoComplete: true },
              { text: "Cambios de mano fluidos", status: "done", autoComplete: true },
              { text: "Desplazamientos circulares", status: "in-progress", autoComplete: true },
            ],
          },
          {
            name: "Subnivel II · Musicalidad aplicada",
            objectives: [
              { text: "Reconocer la clave cubana", status: "in-progress", autoComplete: false },
              { text: "Participar en una Rueda de Casino completa", status: "pending", autoComplete: false },
              { text: "Asistir a un workshop de Timba", status: "pending", autoComplete: false },
            ],
          },
        ],
      },
      { name: "Avanzado", current: false, sublevels: [] },
    ],
  },
  {
    discipline: "Bachata",
    levels: [
      {
        name: "Intermedio",
        current: true,
        sublevels: [
          {
            name: "Subnivel I · Conexión",
            objectives: [
              { text: "Conexión y respuesta en pareja", status: "done", autoComplete: true },
              { text: "Styling básico de torso", status: "in-progress", autoComplete: true },
              { text: "Compartir una noche social bailando bachata", status: "pending", autoComplete: false },
            ],
          },
        ],
      },
    ],
  },
  {
    discipline: "Salsa On1",
    levels: [
      {
        name: "Intermedio",
        current: true,
        sublevels: [
          {
            name: "Subnivel I · Técnica de pareja",
            objectives: [
              { text: "Cross Body Lead con timing preciso", status: "in-progress", autoComplete: true },
              { text: "Giros combinados de dama", status: "pending", autoComplete: true },
              { text: "Grabar una práctica con tu pareja", status: "pending", autoComplete: false },
            ],
          },
        ],
      },
    ],
  },
];

// Próxima clase — usado para countdown sutil en Home.
// Se calcula dinámicamente para mantener "minutos restantes" siempre vivo.
export function getNextClassAt(): Date {
  const d = new Date();
  d.setHours(d.getHours() + 2, 14, 0, 0);
  return d;
}

export type AlertItem = {
  id: string;
  tone: "info" | "warn" | "soft";
  title: string;
  detail: string;
};

export const alerts: AlertItem[] = [
  {
    id: "studio-change",
    tone: "warn",
    title: "Cambio de sala — Salsa On1",
    detail: "El jueves la clase se traslada al Salón Habana.",
  },
  {
    id: "masterclass",
    tone: "soft",
    title: "Taller · Musicalidad en Timba",
    detail: "Quedan 5 cupos para el 08 de noviembre.",
  },
];

// Resumen semanal — Lun → Dom. status: done | today | upcoming | rest
export const weekSummary: { day: string; status: "done" | "today" | "upcoming" | "rest" }[] = [
  { day: "L", status: "done" },
  { day: "M", status: "done" },
  { day: "X", status: "today" },
  { day: "J", status: "upcoming" },
  { day: "V", status: "upcoming" },
  { day: "S", status: "upcoming" },
  { day: "D", status: "rest" },
];

// Historial de asistencia simple por clase (últimas 6 sesiones).
export const attendanceHistory: Record<string, ("present" | "absent" | "late")[]> = {
  "timba-intermedio": ["present", "present", "late", "present", "present", "present"],
  "salsa-on1": ["present", "absent", "present", "present", "present", "present"],
  "bachata-sensual": ["present", "present", "present", "absent", "present", "present"],
  "merengue-social": ["late", "present", "present", "present", "present", "absent"],
};

// Materiales / videos por clase.
export const classMaterials: Record<string, { id: string; title: string; kind: "video" | "lectura" | "audio" }[]> = {
  "timba-intermedio": [
    { id: "v1", title: "Casino en pareja · referencia", kind: "video" },
    { id: "r1", title: "Guía de cambios de mano", kind: "lectura" },
  ],
  "salsa-on1": [
    { id: "v2", title: "Cross Body Lead · técnica", kind: "video" },
    { id: "a1", title: "Playlist On1 — 95 bpm", kind: "audio" },
  ],
  "bachata-sensual": [
    { id: "v3", title: "Conexión y trabajo de peso", kind: "video" },
    { id: "a2", title: "Bachata moderna · selección", kind: "audio" },
  ],
  "merengue-social": [
    { id: "a3", title: "Merengue clásico para práctica", kind: "audio" },
  ],
};

// Feedback breve del profesor por clase.
export const teacherFeedback: Record<string, { author: string; date: string; note: string }> = {
  "timba-intermedio": {
    author: "Yoandri Salas",
    date: "Hace 3 días",
    note: "Tu conexión ha mejorado notablemente. Confía más en la guía y deja que la cadera respire la clave.",
  },
  "salsa-on1": {
    author: "Carla Ríos",
    date: "Semana pasada",
    note: "Muy buen progreso en tus giros. Mantén el trabajo de postura y eje corporal en los cambios de dirección.",
  },
  "bachata-sensual": {
    author: "Diego Montes",
    date: "Hace 5 días",
    note: "Tu interpretación musical sigue creciendo. Sigue reforzando el peso corporal en cada paso lateral.",
  },
  "merengue-social": {
    author: "Lía Fernández",
    date: "Ayer",
    note: "Excelente energía durante las combinaciones. Continúa soltando los hombros para fluir con tu pareja.",
  },
};

// Objetivos con estado para Progreso.
export type ObjectiveStatus = "done" | "in-progress" | "pending";
export const objectivesByClass: Record<string, { text: string; status: ObjectiveStatus }[]> = {
  "timba-intermedio": [
    { text: "Trabajo de casino en pareja", status: "done" },
    { text: "Desplazamientos circulares", status: "in-progress" },
    { text: "Musicalidad aplicada a la clave", status: "pending" },
  ],
  "salsa-on1": [
    { text: "Cross Body Lead consistente", status: "in-progress" },
    { text: "Giros combinados con timing", status: "pending" },
    { text: "Técnica de conducción", status: "in-progress" },
  ],
  "bachata-sensual": [
    { text: "Conexión y respuesta en pareja", status: "done" },
    { text: "Styling básico de torso", status: "in-progress" },
  ],
  "merengue-social": [
    { text: "Coordinación rítmica sostenida", status: "done" },
    { text: "Cambios de dirección fluidos", status: "pending" },
  ],
};

// Timeline académico simple del estudiante.
export const timeline: { id: string; date: string; title: string; detail?: string; kind: "milestone" | "feedback" | "class" }[] = [
  { id: "t1", date: "Oct 2024", title: "Tu primera Rueda de Casino", detail: "Social de la academia", kind: "milestone" },
  { id: "t2", date: "Sep 2024", title: "Te sumaste a Salsa On1", detail: "Nueva disciplina en tu camino", kind: "class" },
  { id: "t3", date: "Ago 2024", title: "30 noches seguidas en pista", kind: "milestone" },
  { id: "t4", date: "Jul 2024", title: "Palabras de Yoandri", detail: "Tu conexión se siente más firme", kind: "feedback" },
  { id: "t5", date: "Jun 2024", title: "Subiste de nivel: Intermedio", kind: "milestone" },
  { id: "t6", date: "Mar 2023", title: "Te uniste a la comunidad", detail: "Primer paso en CERES", kind: "milestone" },
];

// Progreso hacia siguiente nivel.
export const nextLevel = {
  current: "Intermedio",
  next: "Avanzado",
  progress: 0.62,
  requirements: [
    { text: "Mantener constancia en cada semana", done: true },
    { text: "Compartir 3 sociales del trimestre", done: false },
    { text: "Vivir un taller de musicalidad o partnerwork", done: false },
  ],
};

// ===== Roadmap del Pensum por programa =====
// Cada programa tiene etapas (niveles) con estado: completed | current | future.
// Las etapas current muestran objetivos detallados; las completed muestran un
// resumen de logro; las future muestran un preview del contenido.
export type RoadmapObjectiveStatus = "done" | "in-progress" | "action" | "locked";
export type RoadmapObjective = {
  text: string;
  status: RoadmapObjectiveStatus;
};

export type PracticeStatus = "available" | "completed" | "not-applicable";

export type RoadmapPractice = {
  id: string;
  title: string;
  kind: "video" | "exercise" | "reading";
  duration?: string;
  status: PracticeStatus;
  completedAt?: string;
};

export type RoadmapClassStatus = "done" | "in-progress" | "upcoming" | "locked";

export type RoadmapClass = {
  id: string;
  title: string;
  order: number;
  status: RoadmapClassStatus;
  attendedAt?: string;
  practices: RoadmapPractice[];
};

export type RoadmapStage = {
  id: string;
  index: number;
  name: string; // "Sămânță (Semilla)"
  subtitle: string; // "Preparación del terreno"
  content: string; // "Baile social"
  duration: string; // "Semanas 5–16"
  state: "completed" | "current" | "future";
  progress: number; // 0..1
  summary?: string; // texto resumen para etapas completadas
  objectives: RoadmapObjective[];
  classes: RoadmapClass[];
  exam?: RoadmapExam; 
};
export type RoadmapProgram = {
  id: string;
  name: string;
  tagline: string;
  enrolled: boolean;
  globalProgress: number; // 0..1
  currentStageId: string;
  nextObjective: string;
  stages: RoadmapStage[];
  nextClass: string; 
};

export type RoadmapExamStatus = "locked" | "available" | "passed" | "failed";

export type RoadmapExam = {
  id: string;
  title: string;
  status: RoadmapExamStatus;
  scheduledAt?: string;
  passedAt?: string;
};

export const pensumPrograms: RoadmapProgram[] = [
  {
    id: "salsa-timba",
    name: "Salsa y Timba",
    tagline: "El camino del bailador social cubano",
    enrolled: true,
    globalProgress: 0.42,
    currentStageId: "samanta",
    nextObjective: "Completar Musicalidad Aplicada",
    nextClass: "Casino en pareja - sesion 5",
    stages: [
      {
        id: "preparacion",
        index: 1,
        name: "Preparación del terreno",
        subtitle: "Las bases",
        content: "Postura, eje, ritmo y primeros pasos",
        duration: "Semanas 1 – 4",
        state: "completed",
        progress: 1,
        summary: "Cimientos firmes. Encontraste tu ritmo y tu eje en pista.",
        objectives: [
          { text: "Postura corporal y eje", status: "done" },
          { text: "Paso básico cubano", status: "done" },
          { text: "Conteo y clave 2/3", status: "done" },
        ],
                classes: [
          {
            id: "prep-class-1",
            title: "Postura y eje corporal",
            order: 1,
            status: "done",
            attendedAt: "2025-08-05",
            practices: [
              { id: "prep-v1", title: "Ejercicios de eje", kind: "video", status: "completed", completedAt: "2025-08-05" },
            ],
          },
          {
            id: "prep-class-2",
            title: "Paso básico cubano",
            order: 2,
            status: "done",
            attendedAt: "2025-08-07",
            practices: [
              { id: "prep-v2", title: "Paso básico - referencia", kind: "video", status: "completed", completedAt: "2025-08-07" },
            ],
          },
          {
            id: "prep-class-3",
            title: "Conteo y clave 2/3",
            order: 3,
            status: "done",
            attendedAt: "2025-08-12",
            practices: [
              { id: "prep-v3", title: "Escucha activa de clave", kind: "video", status: "completed", completedAt: "2025-08-12" },
              { id: "prep-a1", title: "Playlist de práctica - clave", kind: "exercise", status: "completed", completedAt: "2025-08-13" },
            ],
          },
        ],
      },
      {
        id: "samanta",
        index: 2,
        name: "Sămânță (Semilla)",
        subtitle: "Baile social",
        content: "Interpretación musical y trabajo de peso",
        duration: "Semanas 5 – 16",
        state: "current",
        progress: 0.62,
        objectives: [
          { text: "Casino en pareja consistente", status: "done" },
          { text: "Cambios de mano fluidos", status: "done" },
          { text: "Desplazamientos circulares", status: "in-progress" },
          { text: "Reconocer la clave cubana", status: "action" },
          { text: "Participar en una Rueda de Casino completa", status: "action" },
        ],
                classes: [
          {
            id: "prep-class-1",
            title: "Postura y eje corporal",
            order: 1,
            status: "done",
            attendedAt: "2025-08-05",
            practices: [
              { id: "prep-v1", title: "Ejercicios de eje", kind: "video", status: "completed", completedAt: "2025-08-05" },
            ],
          },
          {
            id: "prep-class-2",
            title: "Paso básico cubano",
            order: 2,
            status: "done",
            attendedAt: "2025-08-07",
            practices: [
              { id: "prep-v2", title: "Paso básico - referencia", kind: "video", status: "completed", completedAt: "2025-08-07" },
            ],
          },
          {
            id: "prep-class-3",
            title: "Conteo y clave 2/3",
            order: 3,
            status: "done",
            attendedAt: "2025-08-12",
            practices: [
              { id: "prep-v3", title: "Escucha activa de clave", kind: "video", status: "completed", completedAt: "2025-08-12" },
              { id: "prep-a1", title: "Playlist de práctica - clave", kind: "exercise", status: "completed", completedAt: "2025-08-13" },
            ],
          },
        ],
      },
      {
        id: "planta",
        index: 3,
        name: "Plantă (Planta)",
        subtitle: "Salsa / Timba Cubana",
        content: "Musicalidad, sabor y vocabulario amplio",
        duration: "Semanas 16 – 32",
        state: "future",
        progress: 0,
        objectives: [
          { text: "Figuras intermedias de casino", status: "locked" },
          { text: "Musicalidad aplicada a la Timba", status: "locked" },
          { text: "Despelote y afro fundamentos", status: "locked" },
        ],
                classes: [
          {
            id: "prep-class-1",
            title: "Postura y eje corporal",
            order: 1,
            status: "done",
            attendedAt: "2025-08-05",
            practices: [
              { id: "prep-v1", title: "Ejercicios de eje", kind: "video", status: "completed", completedAt: "2025-08-05" },
            ],
          },
          {
            id: "prep-class-2",
            title: "Paso básico cubano",
            order: 2,
            status: "done",
            attendedAt: "2025-08-07",
            practices: [
              { id: "prep-v2", title: "Paso básico - referencia", kind: "video", status: "completed", completedAt: "2025-08-07" },
            ],
          },
          {
            id: "prep-class-3",
            title: "Conteo y clave 2/3",
            order: 3,
            status: "done",
            attendedAt: "2025-08-12",
            practices: [
              { id: "prep-v3", title: "Escucha activa de clave", kind: "video", status: "completed", completedAt: "2025-08-12" },
              { id: "prep-a1", title: "Playlist de práctica - clave", kind: "exercise", status: "completed", completedAt: "2025-08-13" },
            ],
          },
        ],
      },
      {
        id: "tufa",
        index: 4,
        name: "Tufă (Arbusto)",
        subtitle: "Salsa Línea On1",
        content: "Conducción precisa y giros combinados",
        duration: "Semanas 32 – 44",
        state: "future",
        progress: 0,
        objectives: [
          { text: "Cross Body Lead avanzado", status: "locked" },
          { text: "Giros combinados con timing", status: "locked" },
          { text: "Shines y styling personal", status: "locked" },
        ],
                classes: [
          {
            id: "prep-class-1",
            title: "Postura y eje corporal",
            order: 1,
            status: "done",
            attendedAt: "2025-08-05",
            practices: [
              { id: "prep-v1", title: "Ejercicios de eje", kind: "video", status: "completed", completedAt: "2025-08-05" },
            ],
          },
          {
            id: "prep-class-2",
            title: "Paso básico cubano",
            order: 2,
            status: "done",
            attendedAt: "2025-08-07",
            practices: [
              { id: "prep-v2", title: "Paso básico - referencia", kind: "video", status: "completed", completedAt: "2025-08-07" },
            ],
          },
          {
            id: "prep-class-3",
            title: "Conteo y clave 2/3",
            order: 3,
            status: "done",
            attendedAt: "2025-08-12",
            practices: [
              { id: "prep-v3", title: "Escucha activa de clave", kind: "video", status: "completed", completedAt: "2025-08-12" },
              { id: "prep-a1", title: "Playlist de práctica - clave", kind: "exercise", status: "completed", completedAt: "2025-08-13" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "merengue-bachata",
    name: "Merengue y Bachata",
    tagline: "Sabor caribeño para cada noche social",
    enrolled: true,
    globalProgress: 0.28,
    currentStageId: "mb-conexion",
    nextObjective: "Compartir una noche social bailando bachata",
    nextClass: "Styling basico de torso",
    stages: [
      {
        id: "mb-bases",
        index: 1,
        name: "Preparación del terreno",
        subtitle: "Las bases",
        content: "Ritmo, paso lateral y conexión inicial",
        duration: "Semanas 1 – 3",
        state: "completed",
        progress: 1,
        summary: "Encontraste el groove caribeño y la conexión con tu pareja.",
        objectives: [
          { text: "Paso básico de merengue", status: "done" },
          { text: "Paso básico de bachata", status: "done" },
        ],
                classes: [
          {
            id: "prep-class-1",
            title: "Postura y eje corporal",
            order: 1,
            status: "done",
            attendedAt: "2025-08-05",
            practices: [
              { id: "prep-v1", title: "Ejercicios de eje", kind: "video", status: "completed", completedAt: "2025-08-05" },
            ],
          },
          {
            id: "prep-class-2",
            title: "Paso básico cubano",
            order: 2,
            status: "done",
            attendedAt: "2025-08-07",
            practices: [
              { id: "prep-v2", title: "Paso básico - referencia", kind: "video", status: "completed", completedAt: "2025-08-07" },
            ],
          },
          {
            id: "prep-class-3",
            title: "Conteo y clave 2/3",
            order: 3,
            status: "done",
            attendedAt: "2025-08-12",
            practices: [
              { id: "prep-v3", title: "Escucha activa de clave", kind: "video", status: "completed", completedAt: "2025-08-12" },
              { id: "prep-a1", title: "Playlist de práctica - clave", kind: "exercise", status: "completed", completedAt: "2025-08-13" },
            ],
          },
        ],
      },
      {
        id: "mb-conexion",
        index: 2,
        name: "Sămânță (Semilla)",
        subtitle: "Conexión social",
        content: "Bailar cualquier social caribeño",
        duration: "Semanas 4 – 12",
        state: "current",
        progress: 0.45,
        objectives: [
          { text: "Conexión y respuesta en pareja", status: "done" },
          { text: "Styling básico de torso", status: "in-progress" },
          { text: "Compartir una noche social bailando bachata", status: "action" },
        ],
                classes: [
          {
            id: "prep-class-1",
            title: "Postura y eje corporal",
            order: 1,
            status: "done",
            attendedAt: "2025-08-05",
            practices: [
              { id: "prep-v1", title: "Ejercicios de eje", kind: "video", status: "completed", completedAt: "2025-08-05" },
            ],
          },
          {
            id: "prep-class-2",
            title: "Paso básico cubano",
            order: 2,
            status: "done",
            attendedAt: "2025-08-07",
            practices: [
              { id: "prep-v2", title: "Paso básico - referencia", kind: "video", status: "completed", completedAt: "2025-08-07" },
            ],
          },
          {
            id: "prep-class-3",
            title: "Conteo y clave 2/3",
            order: 3,
            status: "done",
            attendedAt: "2025-08-12",
            practices: [
              { id: "prep-v3", title: "Escucha activa de clave", kind: "video", status: "completed", completedAt: "2025-08-12" },
              { id: "prep-a1", title: "Playlist de práctica - clave", kind: "exercise", status: "completed", completedAt: "2025-08-13" },
            ],
          },
        ],
      },
      {
        id: "mb-moderna",
        index: 3,
        name: "Plantă (Planta)",
        subtitle: "Bachata Moderna",
        content: "Interpretación musical y trabajo de peso",
        duration: "Semanas 12 – 24",
        state: "future",
        progress: 0,
        objectives: [
          { text: "Trabajo de peso corporal avanzado", status: "locked" },
          { text: "Interpretación musical sensible", status: "locked" },
        ],
                classes: [
          {
            id: "prep-class-1",
            title: "Postura y eje corporal",
            order: 1,
            status: "done",
            attendedAt: "2025-08-05",
            practices: [
              { id: "prep-v1", title: "Ejercicios de eje", kind: "video", status: "completed", completedAt: "2025-08-05" },
            ],
          },
          {
            id: "prep-class-2",
            title: "Paso básico cubano",
            order: 2,
            status: "done",
            attendedAt: "2025-08-07",
            practices: [
              { id: "prep-v2", title: "Paso básico - referencia", kind: "video", status: "completed", completedAt: "2025-08-07" },
            ],
          },
          {
            id: "prep-class-3",
            title: "Conteo y clave 2/3",
            order: 3,
            status: "done",
            attendedAt: "2025-08-12",
            practices: [
              { id: "prep-v3", title: "Escucha activa de clave", kind: "video", status: "completed", completedAt: "2025-08-12" },
              { id: "prep-a1", title: "Playlist de práctica - clave", kind: "exercise", status: "completed", completedAt: "2025-08-13" },
            ],
          },
        ],
      },
    ],
  },
];

// Badges del estudiante.
export const badges = [
  { id: "b1", name: "Primer Paso", detail: "Te uniste a la pista", earned: true },
  { id: "b2", name: "Siempre en Movimiento", detail: "30 noches bailando", earned: true },
  { id: "b3", name: "Social Dancer", detail: "Tu primera noche social", earned: true },
  { id: "b4", name: "Amante de la Timba", detail: "Conexión con la clave", earned: true },
  { id: "b5", name: "Bachatero en Evolución", detail: "Sigue creciendo", earned: false },
  { id: "b6", name: "Ritmo Imparable", detail: "Por desbloquear", earned: false },
];

export const classes: ClassItem[] = [
  {
    id: "timba-intermedio",
    title: "Salsa Cubana",
    teacher: "Yoandri Salas",
    level: "Intermedio",
    discipline: "Salsa Cubana",
    studio: "Salón Habana",
    schedule: "Lun · Mié · Vie — 19:30",
    nextSession: "Hoy, 19:30",
    state: "Consolidando técnica",
    description:
      "Sigue desarrollando tu conexión y musicalidad. Hoy trabajaremos desplazamientos circulares, cambios de mano y figuras de casino en pareja.",
    objectives: [
      "Trabajo de casino en pareja",
      "Desplazamientos circulares y cambios de dirección",
      "Cambios de mano fluidos",
      "Musicalidad aplicada a la clave cubana",
    ],
    attendance: 0.92,
  },
  {
    id: "salsa-on1",
    title: "Salsa On1 · LA Style",
    teacher: "Carla Ríos",
    level: "Intermedio",
    discipline: "Salsa On1",
    studio: "Salón Tropical",
    schedule: "Mar · Jue — 20:00",
    nextSession: "Mañana, 20:00",
    state: "Preparando siguiente nivel",
    description:
      "Una nueva oportunidad para fortalecer tu técnica. Trabajaremos Cross Body Lead, conducción limpia y combinaciones de giros con timing.",
    objectives: [
      "Cross Body Lead con timing preciso",
      "Giros combinados de dama y caballero",
      "Técnica de conducción y marca",
      "Timing y precisión sobre el 1",
    ],
    attendance: 0.88,
  },
  {
    id: "bachata-sensual",
    title: "Bachata Moderna",
    teacher: "Diego Montes",
    level: "Intermedio",
    discipline: "Bachata",
    studio: "Salón Caribe",
    schedule: "Sáb — 18:00",
    nextSession: "Sáb, 18:00",
    state: "Fortaleciendo conexión",
    description:
      "Una sesión para profundizar la conexión en pareja y el trabajo de peso corporal, con interpretación musical aplicada a la bachata moderna.",
    objectives: [
      "Conexión y respuesta en pareja",
      "Styling básico de torso y brazos",
      "Trabajo de peso corporal en cada paso",
      "Interpretación musical sensible",
    ],
    attendance: 0.78,
  },
  {
    id: "merengue-social",
    title: "Merengue Social",
    teacher: "Lía Fernández",
    level: "Iniciación",
    discipline: "Merengue",
    studio: "Salón Habana",
    schedule: "Mié — 18:30",
    nextSession: "Mié, 18:30",
    state: "Practicando fundamentos",
    description:
      "Una clase para soltar el cuerpo y disfrutar la pista. Coordinación rítmica, fluidez corporal y figuras simples para bailar cualquier social.",
    objectives: [
      "Coordinación rítmica sostenida",
      "Fluidez corporal y cadera",
      "Cambios de dirección con la pareja",
      "Trabajo de desplazamiento en pista",
    ],
    attendance: 0.81,
  },
];

export const featuredEvent = {
  id: "social-otono",
  title: "Social de Otoño",
  date: "24 de octubre",
  location: "Salón Habana",
  description:
    "Una noche para poner en práctica todo lo aprendido y disfrutar la pista con la comunidad.",
};

export type EventItem = {
  id: string;
  title: string;
  category: "Social" | "Taller" | "Circuito" | "Práctica" | "Muestra";
  date: string;
  time: string;
  location: string;
  host: string;
  capacity: number;
  attending: number;
  featured?: boolean;
  tagline: string;
  description: string;
  program: { time: string; title: string }[];
  dressCode: string;
  status: "upcoming" | "reserved" | "confirmed" | "limited" | "past";
  level?: "Iniciación" | "Intermedio" | "Avanzado" | "Compañía" | "Todos";
  duration?: string;
  includes?: string[];
  requirements?: string[];
  instructor?: string;
  daysUntil?: number;
  targetAt?: string; // ISO para countdown
  memories?: { id: string; caption: string; variant: "olive" | "cream" | "gold" }[];
};

export const events: EventItem[] = [
  {
    id: "social-otono",
    title: "Social de Otoño",
    category: "Social",
    date: "24 de octubre",
    time: "21:00 — 02:00",
    location: "Salón Habana",
    host: "Comunidad CERES",
    capacity: 220,
    attending: 184,
    featured: true,
    tagline: "Una noche para bailar todo lo aprendido.",
    description:
      "La pista te espera. Una noche para conectar con la comunidad, practicar lo trabajado en clase y descubrir nuevas parejas de baile. Música en vivo entre tandas y DJ residente toda la noche.",
    program: [
      { time: "21:00", title: "Apertura · calentamiento en pista" },
      { time: "21:30", title: "Set de Timba y Salsa Cubana" },
      { time: "23:00", title: "Tanda de Bachata moderna" },
      { time: "00:30", title: "Rueda de Casino abierta" },
    ],
    dressCode: "Como te sientas bailando · calzado cómodo",
    status: "confirmed",
    level: "Todos",
    duration: "5h en pista",
    instructor: "DJ residente · Yoandri Salas",
    includes: ["Música en vivo entre tandas", "Rueda de Casino guiada", "Bebida de bienvenida"],
    requirements: ["Ganas de bailar y compartir"],
    daysUntil: 12,
    memories: [
      { id: "m1", caption: "Social de Verano · Apertura", variant: "olive" },
      { id: "m2", caption: "Rueda de Casino", variant: "gold" },
      { id: "m3", caption: "Tanda de Bachata", variant: "cream" },
    ],
  },
  {
    id: "workshop-musicalidad",
    title: "Taller · Musicalidad en Timba",
    category: "Taller",
    date: "08 de noviembre",
    time: "11:00 — 13:30",
    location: "Salón Habana",
    host: "Yoandri Salas",
    capacity: 24,
    attending: 19,
    tagline: "Escucha la clave, expresa cada instrumento.",
    description:
      "Aprende a interpretar la música más allá de los pasos. Trabajaremos clave, tumbao y cómo dejar que cada instrumento guíe tu movimiento en la pista.",
    program: [
      { time: "11:00", title: "Calentamiento y escucha activa" },
      { time: "11:45", title: "Clave cubana y tumbao" },
      { time: "12:45", title: "Improvisación con la música" },
    ],
    dressCode: "Ropa cómoda · zapatos de baile",
    status: "limited",
    level: "Intermedio",
    duration: "2h 30m",
    instructor: "Yoandri Salas",
    includes: ["Playlist de práctica", "Material descargable", "Feedback en grupo"],
    requirements: ["Bases de Salsa Cubana", "Ganas de explorar la música"],
    daysUntil: 27,
    memories: [
      { id: "m1", caption: "Workshop anterior · 2024", variant: "gold" },
      { id: "m2", caption: "Sesión de musicalidad", variant: "olive" },
    ],
  },
  {
    id: "circuito-girl-style",
    title: "Circuito · Ceres Fit",
    category: "Circuito",
    date: "15 de noviembre",
    time: "10:00 — 14:00",
    location: "Salón Tropical",
    host: "Carla Ríos",
    capacity: 30,
    attending: 22,
    tagline: "Presencia, fluidez y estilo personal en la pista.",
    description:
      "Cuatro horas para desarrollar tu presencia, elegancia y confianza al bailar. Mejora la fluidez de tu cuerpo y descubre herramientas que enriquezcan tu styling.",
    program: [
      { time: "10:00", title: "Body Movement · fluidez y peso" },
      { time: "11:30", title: "Girl Style · presencia y actitud" },
      { time: "13:00", title: "Aplicación libre con música" },
    ],
    dressCode: "Ropa que te haga sentir libre",
    status: "reserved",
    level: "Todos",
    duration: "4h",
    instructor: "Carla Ríos",
    includes: ["Material grabado", "Playlist de práctica", "Sesión de fotos grupal"],
    requirements: ["Cualquier nivel · solo ganas de bailar"],
    daysUntil: 34,
  },
  {
    id: "practica-guiada",
    title: "Práctica Guiada · Partnerwork",
    category: "Práctica",
    date: "30 de noviembre",
    time: "18:00 — 19:30",
    location: "Salón Caribe",
    host: "Diego Montes",
    capacity: 40,
    attending: 18,
    tagline: "Repasa, suelta dudas y conecta en pareja.",
    description:
      "Un espacio relajado para repasar lo trabajado en clase, resolver dudas y practicar partnerwork con distintas parejas. Sin presión, solo pista y comunidad.",
    program: [
      { time: "18:00", title: "Bienvenida y rotación abierta" },
      { time: "18:30", title: "Repaso guiado de combinaciones" },
      { time: "19:00", title: "Práctica libre con DJ" },
    ],
    dressCode: "Ropa cómoda · calzado de baile",
    status: "upcoming",
    level: "Todos",
    duration: "1h 30m",
    instructor: "Diego Montes",
    includes: ["Acompañamiento del instructor", "DJ en vivo"],
    requirements: ["Haber asistido a clases recientes"],
    daysUntil: 49,
  },
  {
    id: "muestra-fin-temporada",
    title: "Muestra de Fin de Temporada",
    category: "Muestra",
    date: "12 de diciembre",
    time: "19:00 — 21:00",
    location: "Escenario Principal",
    host: "Comunidad CERES",
    capacity: 180,
    attending: 96,
    tagline: "Comparte tu trabajo con la comunidad.",
    description:
      "Una noche para subir a escena lo trabajado durante la temporada. Bailarines de todos los niveles presentan piezas en Timba, Salsa, Bachata y Merengue ante familia y amigos.",
    program: [
      { time: "19:00", title: "Bienvenida y palabras del equipo" },
      { time: "19:20", title: "Presentaciones por disciplina" },
      { time: "20:30", title: "Cierre con baile abierto" },
    ],
    dressCode: "Vestuario coordinado por grupo",
    status: "upcoming",
    level: "Todos",
    duration: "2h",
    instructor: "Equipo de instructores",
    includes: ["Acceso a escenario", "Pista abierta al cierre", "Fotos y video"],
    requirements: ["Participación coordinada con tu instructor"],
    daysUntil: 61,
  },
];

// Galería pasada — memorias generales de la academia.
export const pastMemories = [
  { id: "p1", title: "Social de Verano 2024", date: "Jul 2024", variant: "olive" as const },
  { id: "p2", title: "Taller", date: "Mar 2024", variant: "gold" as const },
  { id: "p3", title: "Muestra de Primavera", date: "May 2024", variant: "cream" as const },
  { id: "p4", title: "Noche de Bachata", date: "Feb 2024", variant: "olive" as const },
];

// Eventos favoritos del estudiante (ids).
export const favoriteEventIds = ["workshop-musicalidad", "muestra-fin-temporada"];

export const quote = {
  text: "La pista no se conquista, se camina. Un compás a la vez.",
  author: "Yoandri Salas",
};

export const achievements = [
  { id: "first-social", title: "Tu primera noche social", year: 2023 },
  { id: "30-day-streak", title: "30 noches seguidas bailando", year: 2024 },
  { id: "rueda-casino", title: "Primera Rueda de Casino completa", year: 2024 },
  { id: "first-workshop", title: "Tu primer workshop especializado", year: 2024 },
];

// ============================================================
// SISTEMA UNIFICADO DE PROGRESO
// Cada clase se conecta con una etapa del pensum.
// Esto permite reusar los 4 conceptos en toda la sección Clases:
//   Estado actual · Próximo objetivo · Evidencia · Acción recomendada
// ============================================================

export type ClassJourney = {
  programId: string;          // referencia a pensumPrograms[].id
  stageName: string;          // "Sămânță (Semilla)"
  stageProgress: number;      // 0..1 progreso de la etapa
  nextObjective: string;      // próximo objetivo del pensum
  completedInClass: string[]; // objetivos del pensum impulsados por esta clase ya logrados
  upcomingInClass: string[];  // objetivos del pensum aún por trabajar en esta clase
  recommendation: string;     // acción recomendada de la semana
};

export const classJourney: Record<string, ClassJourney> = {
  "timba-intermedio": {
    programId: "salsa-timba",
    stageName: "Sămânță (Semilla)",
    stageProgress: 0.62,
    nextObjective: "Reconocer la clave cubana",
    completedInClass: [
      "Casino en pareja consistente",
      "Cambios de mano fluidos",
    ],
    upcomingInClass: [
      "Reconocer la clave cubana",
      "Participar en una Rueda de Casino completa",
    ],
    recommendation:
      "Practica reconocer la clave 2/3 durante 10 minutos antes de tu próxima sesión.",
  },
  "salsa-on1": {
    programId: "salsa-timba",
    stageName: "Sămânță (Semilla)",
    stageProgress: 0.62,
    nextObjective: "Cross Body Lead con doble giro",
    completedInClass: ["Cross Body Lead con timing preciso"],
    upcomingInClass: [
      "Giros combinados de dama",
      "Shines y styling personal",
    ],
    recommendation:
      "Graba un Cross Body Lead con tu pareja y compáralo con la referencia del Subnivel I.",
  },
  "bachata-sensual": {
    programId: "merengue-bachata",
    stageName: "Sămânță (Semilla)",
    stageProgress: 0.45,
    nextObjective: "Compartir una noche social bailando bachata",
    completedInClass: ["Conexión y respuesta en pareja"],
    upcomingInClass: [
      "Styling básico de torso",
      "Trabajo de peso corporal en cada paso",
    ],
    recommendation:
      "Reserva una noche social esta semana — te falta esa evidencia para cerrar la etapa.",
  },
  "merengue-social": {
    programId: "merengue-bachata",
    stageName: "Sămânță (Semilla)",
    stageProgress: 0.45,
    nextObjective: "Coordinación rítmica sostenida en pista",
    completedInClass: ["Paso básico de merengue"],
    upcomingInClass: [
      "Cambios de dirección con la pareja",
      "Trabajo de desplazamiento en pista",
    ],
    recommendation:
      "Suma 2 noches sociales este mes para consolidar la coordinación rítmica.",
  },
};

// ============================================================
// Feedback evolutivo del instructor (versión premium)
// ============================================================

export type InstructorEvolution = {
  strengths: string[];        // Fortalezas detectadas
  opportunities: string[];    // Oportunidades de mejora
  history: { date: string; note: string }[];
};

export const instructorEvolution: Record<string, InstructorEvolution> = {
  "timba-intermedio": {
    strengths: ["Musicalidad", "Conexión en pareja", "Timing"],
    opportunities: ["Guía firme", "Expresión corporal", "Postura del eje"],
    history: [
      { date: "Hace 3 días", note: "Tu conexión ha mejorado notablemente. Confía más en la guía." },
      { date: "Hace 2 semanas", note: "La cadera empieza a respirar la clave — sigue por ahí." },
      { date: "Hace 1 mes", note: "Trabajamos eje corporal: foco en los desplazamientos circulares." },
    ],
  },
  "salsa-on1": {
    strengths: ["Precisión", "Postura", "Memoria coreográfica"],
    opportunities: ["Marca clara", "Soltura del torso", "Conducción suave"],
    history: [
      { date: "Semana pasada", note: "Muy buen progreso en tus giros. Mantén el trabajo de eje." },
      { date: "Hace 3 semanas", note: "Limpieza en el Cross Body Lead — el timing ya es tuyo." },
    ],
  },
  "bachata-sensual": {
    strengths: ["Sensibilidad musical", "Conexión", "Peso corporal"],
    opportunities: ["Styling de torso", "Respiración del movimiento"],
    history: [
      { date: "Hace 5 días", note: "Tu interpretación musical sigue creciendo." },
      { date: "Hace 2 semanas", note: "Más peso en cada paso lateral — se nota." },
    ],
  },
  "merengue-social": {
    strengths: ["Energía", "Coordinación", "Disfrute en pista"],
    opportunities: ["Soltar hombros", "Mantener el eje en los giros"],
    history: [
      { date: "Ayer", note: "Excelente energía durante las combinaciones." },
      { date: "Hace 10 días", note: "Sigue soltando los hombros para fluir con tu pareja." },
    ],
  },
};

// ============================================================
// Continúa avanzando — material ligado al próximo objetivo
// ============================================================

export type PracticeItem = {
  id: string;
  kind: "video" | "lectura" | "audio";
  title: string;
};

export const practiceForObjective: Record<
  string,
  { forObjective: string; items: PracticeItem[] }
> = {
  "timba-intermedio": {
    forObjective: "Reconocer la clave cubana",
    items: [
      { id: "v1", kind: "video", title: "Clave cubana para bailarines" },
      { id: "r1", kind: "lectura", title: "Guía de musicalidad: clave 2/3" },
      { id: "a1", kind: "audio", title: "Playlist · escucha activa de clave" },
    ],
  },
  "salsa-on1": {
    forObjective: "Cross Body Lead con doble giro",
    items: [
      { id: "v2", kind: "video", title: "Cross Body Lead · técnica avanzada" },
      { id: "a2", kind: "audio", title: "Playlist On1 — 95 bpm" },
    ],
  },
  "bachata-sensual": {
    forObjective: "Compartir una noche social bailando bachata",
    items: [
      { id: "v3", kind: "video", title: "Cómo sobrevivir tu primera social" },
      { id: "a3", kind: "audio", title: "Bachata moderna · selección" },
    ],
  },
  "merengue-social": {
    forObjective: "Coordinación rítmica sostenida",
    items: [
      { id: "a4", kind: "audio", title: "Merengue clásico para práctica" },
    ],
  },
};

// ============================================================
// Insights automáticos del historial
// ============================================================

export type HistoryInsight = {
  id: string;
  kind: "growth" | "streak" | "best" | "benchmark";
  headline: string;
  detail: string;
};

export const historyInsights: HistoryInsight[] = [
  {
    id: "i1",
    kind: "growth",
    headline: "Tu constancia subió 12% este mes",
    detail: "De 73% en septiembre a 85% en octubre.",
  },
  {
    id: "i2",
    kind: "streak",
    headline: "Llevas 6 sesiones consecutivas asistiendo",
    detail: "Tu racha más larga de la temporada.",
  },
  {
    id: "i3",
    kind: "best",
    headline: "Tu mejor disciplina es Salsa Cubana",
    detail: "92% de asistencia · la más alta de tus clases.",
  },
  {
    id: "i4",
    kind: "benchmark",
    headline: "Estás por encima del promedio de tu nivel",
    detail: "Promedio Intermedio: 71% · tú: 85%.",
  },
];

// Historial agrupado por mes.
export const historyByMonth: { month: string; pct: number; sessions: number }[] = [
  { month: "Octubre", pct: 0.85, sessions: 12 },
  { month: "Septiembre", pct: 0.73, sessions: 10 },
  { month: "Agosto", pct: 0.66, sessions: 9 },
];

// Requisitos para desbloquear etapas futuras del pensum.
export const stageUnlockRequirements: Record<string, { text: string; done: boolean }[]> = {
  planta: [
    { text: "Completar los objetivos de Sămânță", done: false },
    { text: "Mantener asistencia mínima del 75%", done: true },
    { text: "Validación del instructor en una rueda", done: false },
  ],
  tufa: [
    { text: "Completar Plantă", done: false },
    { text: "Asistir a 1 taller de musicalidad", done: false },
  ],
  "mb-moderna": [
    { text: "Completar los objetivos de Sămânță", done: false },
    { text: "Compartir 2 noches sociales bailando bachata", done: false },
  ],
};

// Recomendación inteligente de la semana (global).
export const weeklyRecommendation = {
  title: "Recomendación de esta semana",
  body: "Practica reconocer la clave cubana 10 minutos antes de cada clase. Te acercarás 1 objetivo a cerrar Sămânță.",
  cta: "Ver práctica sugerida",
};

export const CLASS_COPY = {
  objectiveCurrent: "Objetivo actual",
  nextObjective: "Próximo objetivo",

  consistency: "Constancia",
  attendance: "Asistencia",

  viewPlan: "Ver plan",
  viewDetails: "Ver detalle",
  viewHistory: "Ver historial",

  currentStage: "Etapa actual",

  nextSession: "Próxima sesión",

  attendanceSuffix: "de asistencia",
} as const;


export function getStageDisplay(
  stageName: string,
  mode: "short" | "full"
) {
  const short =
    stageName.match(/\(([^)]+)\)/)?.[1] ??
    stageName;

  if (mode === "short") return short;

  return `${stageName}`;
}

export type LessonState = "completed" | "current" | "locked";

export type Lesson = {
  id: string;
  index: number; // "Clase N" within the whole program (1-based)
  title: string;
  state: LessonState;
  schedule?: string;
  teacher?: string;
  location?: string;
  objective?: string;
  attendance?: "pending" | "confirmed" | "missed";
  /** Short teaser shown on locked nodes to spark curiosity. */
  preview?: string;
  /** Title of the lesson unlocked after this one — used on the current card. */
  unlocks?: string;
  /** Count of downloadable resources (videos/audios/reads) for this lesson. */
  resourcesCount?: number;
};

export type Stage = {
  id: string;
  name: string;        // e.g. "Sămânță (Semilla)"
  romanized?: string;
  weeksLabel: string;  // e.g. "Semanas 5 - 16"
  lessons: Lesson[];
};

export type Program = {
  id: string;
  brand: string;
  stages: Stage[];
};

export type Lane = "left" | "center" | "right";

export type JourneyNode = {
  id: string;
  journeyIndex: number;
  stageId: string;
  stageName: string;
  lesson: Lesson;
  lane: Lane;
  state: LessonState;
};


export const program: Program = {
  id: "ceres-salsa-cubana",
  brand: "CERES",
  stages: [
    {
      id: "samanta",
      name: "Sămânță (Semilla)",
      weeksLabel: "Semanas 5 - 16",
      lessons: [
        {
          id: "s1-c1",
          index: 1,
          title: "Fundamentos de la Salsa Cubana",
          state: "completed",
        },
        {
          id: "s1-c2",
          index: 2,
          title: "Paso Básico y Peso Corporal",
          state: "completed",
        },
        {
          id: "s1-c3",
          index: 3,
          title: "Timba — Salsa Cubana",
          state: "current",
          schedule: "Hoy · Sáb, 18:00",
          teacher: "Diego Montes",
          location: "Salón Caribe",
          objective: "Reconocer la clave cubana",
          attendance: "pending",
          unlocks: "Rueda de Casino Básica",
          resourcesCount: 2,
        },
        {
          id: "s1-c4",
          index: 4,
          title: "Giros y Vacilón",
          state: "locked",
          preview: "Cambio de pareja",
        },
        {
          id: "s1-c5",
          index: 5,
          title: "Rueda de Casino Básica",
          state: "locked",
          preview: "Rueda en grupo",
        },
        {
          id: "s1-c6",
          index: 6,
          title: "Combinación Final",
          state: "locked",
          preview: "Cerrar la etapa Semilla",
        },
      ],
    },
    {
      id: "radacina",
      name: "Rădăcină (Raíz)",
      weeksLabel: "Semanas 17 - 28",
      lessons: [
        { id: "s2-c1", index: 7, title: "Son Cubano Tradicional", state: "locked", preview: "Raíces del son" },
        { id: "s2-c2", index: 8, title: "Contratiempo y Musicalidad", state: "locked", preview: "Musicalidad" },
        { id: "s2-c3", index: 9, title: "Dile Que No — Variaciones", state: "locked", preview: "Nuevas variantes" },
        { id: "s2-c4", index: 10, title: "Guapea con Estilo", state: "locked", preview: "Estilo personal" },
        { id: "s2-c5", index: 11, title: "Enchufla Doble", state: "locked", preview: "Doble enchufla" },
      ],
    },
    {
      id: "floare",
      name: "Floare (Flor)",
      weeksLabel: "Semanas 29 - 40",
      lessons: [
        { id: "s3-c1", index: 12, title: "Sombrero y Setenta", state: "locked", preview: "Figuras clásicas" },
        { id: "s3-c2", index: 13, title: "Cadena y Exhibela", state: "locked", preview: "Encadenar figuras" },
        { id: "s3-c3", index: 14, title: "Coreografía Grupal", state: "locked", preview: "Bailar en grupo" },
        { id: "s3-c4", index: 15, title: "Muestra Final", state: "locked", preview: "Muestra en escena" },
      ],
    },
  ],
};