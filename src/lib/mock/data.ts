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
  },
];

export const quote = {
  text: "El movimiento es el canto del cuerpo, un lenguaje silencioso del alma.",
  author: "Martha Graham",
};

export const achievements = [
  { id: "first-recital", title: "Primer Recital", year: 2023 },
  { id: "30-day-streak", title: "30 Días de Práctica", year: 2024 },
  { id: "company-invitation", title: "Invitación a la Compañía", year: 2024 },
];