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
    title: "Workshop · Musicalidad en Timba",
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
    { text: "Vivir un workshop de musicalidad o partnerwork", done: false },
  ],
};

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
    title: "Timba — Salsa Cubana",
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
  id: "laurel-gala",
  title: "Social de Otoño",
  date: "24 de octubre",
  location: "Salón Habana",
  description:
    "Una noche para conectar, practicar y disfrutar la pista con la comunidad.",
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
  text: "La pista no se conquista, se camina. Un compás a la vez.",
  author: "Yoandri Salas",
};

export const achievements = [
  { id: "first-social", title: "Primera Noche Social", year: 2023 },
  { id: "30-day-streak", title: "30 Días en Pista", year: 2024 },
  { id: "rueda-casino", title: "Primera Rueda de Casino", year: 2024 },
];