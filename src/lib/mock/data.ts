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
  category: "Social" | "Workshop" | "Intensivo" | "Práctica" | "Muestra";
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
    title: "Workshop · Musicalidad en Timba",
    category: "Workshop",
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
    id: "intensivo-girl-style",
    title: "Intensivo · Girl Style y Body Movement",
    category: "Intensivo",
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
  { id: "p2", title: "Workshop de Musicalidad", date: "Mar 2024", variant: "gold" as const },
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