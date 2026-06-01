export type ClassItem = {
  id: string;
  title: string;
  teacher: string;
  level: "Iniciación" | "Intermedio" | "Avanzado" | "Compañía";
  discipline: "Ballet" | "Contemporáneo" | "Jazz" | "Repertorio";
  studio: string;
  schedule: string;
  nextSession: string;
  description: string;
  objectives: string[];
  attendance: number;
};

export const user = {
  name: "Elena",
  fullName: "Elena Marchetti",
  tier: "Miembro de la Academia",
  discipline: "Contemporáneo y Ballet",
  level: "Avanzado",
  joinedYear: 2023,
  attendance: 0.85,
  classesLeft: 12,
  streak: 7,
};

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
    title: "Cambio de sala — Ballet IV",
    detail: "El jueves la clase se traslada al Estudio A.",
  },
  {
    id: "masterclass",
    tone: "soft",
    title: "Masterclass · Julian Vance",
    detail: "Quedan 5 plazas para el 08 de noviembre.",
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
  "contemporary-iii": ["present", "present", "late", "present", "present", "present"],
  "classical-ballet": ["present", "absent", "present", "present", "present", "present"],
  "repertoire": ["present", "present", "present", "absent", "present", "present"],
  "jazz-foundations": ["late", "present", "present", "present", "present", "absent"],
};

// Materiales / videos por clase.
export const classMaterials: Record<string, { id: string; title: string; kind: "video" | "lectura" | "audio" }[]> = {
  "contemporary-iii": [
    { id: "v1", title: "Frase de suelo — Vance", kind: "video" },
    { id: "r1", title: "Notas sobre release", kind: "lectura" },
  ],
  "classical-ballet": [
    { id: "v2", title: "Adagio en centro · referencia", kind: "video" },
    { id: "a1", title: "Pista de barra — 3/4", kind: "audio" },
  ],
  "repertoire": [
    { id: "v3", title: "Extracto Gala Vernal 2024", kind: "video" },
  ],
  "jazz-foundations": [
    { id: "a2", title: "Playlist de aislamientos", kind: "audio" },
  ],
};

// Feedback breve del profesor por clase.
export const teacherFeedback: Record<string, { author: string; date: string; note: string }> = {
  "contemporary-iii": {
    author: "Maestro Vance",
    date: "Hace 3 días",
    note: "Cuida la respiración en el descenso. La frase larga ya empieza a respirar contigo.",
  },
  "classical-ballet": {
    author: "Madame Laurent",
    date: "Semana pasada",
    note: "Líneas más claras en el adagio. Sigue trabajando el épaulement.",
  },
  "repertoire": {
    author: "Maestra Cassel",
    date: "Hace 5 días",
    note: "Excelente memoria del fraseo. Prepárate para entrar en escena con el ensamble.",
  },
  "jazz-foundations": {
    author: "Sr. Oliva",
    date: "Ayer",
    note: "Ritmo afinado. Confía más en la cadera al iniciar el aislamiento.",
  },
};

// Objetivos con estado para Progreso.
export type ObjectiveStatus = "done" | "in-progress" | "pending";
export const objectivesByClass: Record<string, { text: string; status: ObjectiveStatus }[]> = {
  "contemporary-iii": [
    { text: "Articulación de columna en transiciones", status: "done" },
    { text: "Memoria coreográfica en frases largas", status: "in-progress" },
    { text: "Rango dinámico y musicalidad", status: "pending" },
  ],
  "classical-ballet": [
    { text: "Claridad de línea en adagio", status: "in-progress" },
    { text: "Resistencia en puntas", status: "pending" },
    { text: "Épaulement y fraseo musical", status: "in-progress" },
  ],
  "repertoire": [
    { text: "Encarnar intención coreográfica", status: "done" },
    { text: "Sincronía del ensamble", status: "in-progress" },
  ],
  "jazz-foundations": [
    { text: "Precisión rítmica", status: "done" },
    { text: "Resistencia del centro", status: "pending" },
  ],
};

// Timeline académico simple del estudiante.
export const timeline: { id: string; date: string; title: string; detail?: string; kind: "milestone" | "feedback" | "class" }[] = [
  { id: "t1", date: "Oct 2024", title: "Invitación a Compañía", detail: "Por Maestra Cassel", kind: "milestone" },
  { id: "t2", date: "Sep 2024", title: "Inicio temporada I", kind: "class" },
  { id: "t3", date: "Ago 2024", title: "30 días de práctica continua", kind: "milestone" },
  { id: "t4", date: "Jul 2024", title: "Feedback · Vance", detail: "Frase larga sólida", kind: "feedback" },
  { id: "t5", date: "Jun 2024", title: "Subida a Avanzado", kind: "milestone" },
];

// Progreso hacia siguiente nivel.
export const nextLevel = {
  current: "Avanzado",
  next: "Compañía",
  progress: 0.62,
  requirements: [
    { text: "85% de asistencia sostenida", done: true },
    { text: "Repertorio completo de temporada", done: false },
    { text: "Audición de primavera", done: false },
  ],
};

// Badges del estudiante.
export const badges = [
  { id: "b1", name: "Constancia", detail: "30 días", earned: true },
  { id: "b2", name: "Escena", detail: "Primer recital", earned: true },
  { id: "b3", name: "Compañía", detail: "Invitación", earned: true },
  { id: "b4", name: "Repertorio", detail: "Por desbloquear", earned: false },
  { id: "b5", name: "Maestría", detail: "Por desbloquear", earned: false },
];

export const classes: ClassItem[] = [
  {
    id: "contemporary-iii",
    title: "Contemporáneo III",
    teacher: "Maestro Julian Vance",
    level: "Avanzado",
    discipline: "Contemporáneo",
    studio: "Estudio A",
    schedule: "Lun · Mié · Vie — 16:30",
    nextSession: "Hoy, 16:30",
    description:
      "Un estudio avanzado de la técnica release y el trabajo de suelo, entrelazando respiración, gravedad y fraseo coreográfico en un vocabulario personal de movimiento.",
    objectives: [
      "Refinar la articulación de la columna y las transiciones con peso",
      "Desarrollar memoria coreográfica en frases largas",
      "Cultivar la musicalidad y el rango dinámico",
    ],
    attendance: 0.92,
  },
  {
    id: "classical-ballet",
    title: "Ballet Clásico IV",
    teacher: "Madame Beatrice Laurent",
    level: "Avanzado",
    discipline: "Ballet",
    studio: "Estudio II",
    schedule: "Mar · Jue — 09:30",
    nextSession: "Mañana, 09:30",
    description:
      "Una práctica dedicada de barra y centro arraigada en la escuela francesa, puliendo la línea, el port de bras y el adagio.",
    objectives: [
      "Lograr claridad de línea en el adagio",
      "Fortalecer la resistencia en puntas",
      "Refinar el épaulement y el fraseo musical",
    ],
    attendance: 0.88,
  },
  {
    id: "repertoire",
    title: "Repertorio de Compañía",
    teacher: "Maestra Inés Cassel",
    level: "Compañía",
    discipline: "Repertorio",
    studio: "Sala Mayor",
    schedule: "Sáb — 11:00",
    nextSession: "Sáb, 11:00",
    description:
      "Ensayos para la muestra de temporada. Extractos del repertorio neoclásico y contemporáneo seleccionados del archivo CERES.",
    objectives: [
      "Encarnar la intención coreográfica",
      "Sincronizar el tiempo del ensamble",
      "Prepararse para la Gala Vernal",
    ],
    attendance: 0.78,
  },
  {
    id: "jazz-foundations",
    title: "Fundamentos de Jazz",
    teacher: "Sr. Mateo Oliva",
    level: "Intermedio",
    discipline: "Jazz",
    studio: "Estudio B",
    schedule: "Mié — 18:00",
    nextSession: "Mié, 18:00",
    description:
      "Jazz lírico con sensibilidad clásica — aislamientos, síncopa y expresión estilizada.",
    objectives: [
      "Fortalecer la precisión rítmica",
      "Ampliar la calidad interpretativa",
      "Construir resistencia sostenida del centro",
    ],
    attendance: 0.81,
  },
];

export const featuredEvent = {
  id: "laurel-gala",
  title: "La Gala del Laurel",
  date: "24 de octubre",
  location: "Escenario Principal",
  description:
    "Una velada de interpretación neoclásica. Los ensayos comienzan el sábado en la Sala Mayor.",
};

export type EventItem = {
  id: string;
  title: string;
  category: "Gala" | "Masterclass" | "Audición" | "Muestra" | "Encuentro";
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
    id: "laurel-gala",
    title: "La Gala del Laurel",
    category: "Gala",
    date: "24 de octubre",
    time: "20:00 — 22:30",
    location: "Escenario Principal",
    host: "Compañía CERES",
    capacity: 220,
    attending: 184,
    featured: true,
    tagline: "Una velada de interpretación neoclásica.",
    description:
      "La cita anual de la academia. Bailarines de la compañía y alumnado avanzado presentan extractos del repertorio neoclásico y contemporáneo bajo la dirección artística de la Maestra Inés Cassel.",
    program: [
      { time: "20:00", title: "Apertura — Variación del Laurel" },
      { time: "20:30", title: "Suite Neoclásica · Compañía" },
      { time: "21:15", title: "Estreno contemporáneo · Vance" },
      { time: "22:00", title: "Final coral y saludos" },
    ],
    dressCode: "Etiqueta — tonos ivory, oliva o dorado",
    status: "confirmed",
    level: "Todos",
    duration: "2h 30m",
    instructor: "Dirección · Inés Cassel",
    includes: ["Programa impreso", "Brindis posterior", "Acceso a backstage"],
    requirements: ["Reserva confirmada", "Llegada 30 min antes"],
    daysUntil: 12,
    memories: [
      { id: "m1", caption: "Gala 2023 · Apertura", variant: "olive" },
      { id: "m2", caption: "Saludo final", variant: "gold" },
      { id: "m3", caption: "Backstage", variant: "cream" },
    ],
  },
  {
    id: "masterclass-vance",
    title: "Masterclass · Julian Vance",
    category: "Masterclass",
    date: "08 de noviembre",
    time: "11:00 — 13:30",
    location: "Estudio A",
    host: "Maestro Julian Vance",
    capacity: 24,
    attending: 19,
    tagline: "Release, peso y respiración contemporánea.",
    description:
      "Dos horas y media de inmersión en la técnica release con uno de los referentes europeos del contemporáneo. Cupo limitado para preservar el trabajo individual.",
    program: [
      { time: "11:00", title: "Calentamiento guiado en suelo" },
      { time: "11:45", title: "Frases largas y transiciones" },
      { time: "12:45", title: "Improvisación dirigida" },
    ],
    dressCode: "Ropa de ensayo neutra · pies descalzos",
    status: "limited",
    level: "Avanzado",
    duration: "2h 30m",
    instructor: "Maestro Julian Vance",
    includes: ["Material de trabajo", "Grabación personal", "Feedback individual"],
    requirements: ["Nivel intermedio-avanzado", "Experiencia en suelo"],
    daysUntil: 27,
    memories: [
      { id: "m1", caption: "Masterclass · 2024", variant: "gold" },
      { id: "m2", caption: "Trabajo de suelo", variant: "olive" },
    ],
  },
  {
    id: "audicion-primavera",
    title: "Audición Compañía · Primavera",
    category: "Audición",
    date: "15 de noviembre",
    time: "10:00 — 14:00",
    location: "Sala Mayor",
    host: "Dirección Artística",
    capacity: 60,
    attending: 41,
    tagline: "Convocatoria abierta para la temporada de primavera.",
    description:
      "Audición formal para integrar el elenco de la próxima temporada. Se evalúa técnica clásica, lenguaje contemporáneo y presencia escénica.",
    program: [
      { time: "10:00", title: "Barra clásica colectiva" },
      { time: "11:30", title: "Variación contemporánea" },
      { time: "13:00", title: "Entrevistas individuales" },
    ],
    dressCode: "Maillot negro · medias rosadas o naturales",
    status: "reserved",
    level: "Avanzado",
    duration: "4h",
    instructor: "Dirección Artística",
    includes: ["Acceso a sala", "Hoja de evaluación", "Entrevista personal"],
    requirements: ["Nivel avanzado", "Carta de motivación"],
    daysUntil: 34,
  },
  {
    id: "muestra-iniciacion",
    title: "Muestra de Iniciación",
    category: "Muestra",
    date: "30 de noviembre",
    time: "18:00 — 19:30",
    location: "Estudio II",
    host: "Madame Beatrice Laurent",
    capacity: 80,
    attending: 52,
    tagline: "Primeras puestas en escena del alumnado novel.",
    description:
      "Una tarde íntima en la que los grupos de iniciación comparten su trabajo de trimestre con familias y comunidad de la academia.",
    program: [
      { time: "18:00", title: "Bienvenida y palabras de la dirección" },
      { time: "18:15", title: "Variaciones por niveles" },
      { time: "19:15", title: "Cierre y brindis" },
    ],
    dressCode: "Vestuario asignado por clase",
    status: "upcoming",
    level: "Iniciación",
    duration: "1h 30m",
    instructor: "Madame Beatrice Laurent",
    includes: ["Programa", "Brindis"],
    daysUntil: 49,
  },
  {
    id: "encuentro-archivo",
    title: "Encuentro · Archivo CERES",
    category: "Encuentro",
    date: "12 de diciembre",
    time: "19:00 — 20:30",
    location: "Biblioteca",
    host: "Maestra Inés Cassel",
    capacity: 35,
    attending: 22,
    tagline: "Conversación sobre el repertorio histórico de la casa.",
    description:
      "Una charla abierta sobre la historia coreográfica de CERES, con proyección de archivos audiovisuales y lectura comentada de partituras de movimiento.",
    program: [
      { time: "19:00", title: "Introducción histórica" },
      { time: "19:30", title: "Proyección comentada" },
      { time: "20:10", title: "Diálogo abierto" },
    ],
    dressCode: "Asistencia libre",
    status: "upcoming",
    level: "Todos",
    duration: "1h 30m",
    instructor: "Maestra Inés Cassel",
    includes: ["Material de archivo", "Lectura comentada"],
    daysUntil: 61,
  },
];

// Galería pasada — memorias generales de la academia.
export const pastMemories = [
  { id: "p1", title: "Gala del Laurel 2023", date: "Oct 2023", variant: "olive" as const },
  { id: "p2", title: "Masterclass Vance · I", date: "Mar 2024", variant: "gold" as const },
  { id: "p3", title: "Muestra de Primavera", date: "May 2024", variant: "cream" as const },
];

// Eventos favoritos del estudiante (ids).
export const favoriteEventIds = ["masterclass-vance", "encuentro-archivo"];

export const quote = {
  text: "El movimiento es el canto del cuerpo, un lenguaje silencioso del alma.",
  author: "Martha Graham",
};

export const achievements = [
  { id: "first-recital", title: "Primer Recital", year: 2023 },
  { id: "30-day-streak", title: "30 Días de Práctica", year: 2024 },
  { id: "company-invitation", title: "Invitación a la Compañía", year: 2024 },
];