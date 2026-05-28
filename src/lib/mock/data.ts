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

export const quote = {
  text: "El movimiento es el canto del cuerpo, un lenguaje silencioso del alma.",
  author: "Martha Graham",
};

export const achievements = [
  { id: "first-recital", title: "Primer Recital", year: 2023 },
  { id: "30-day-streak", title: "30 Días de Práctica", year: 2024 },
  { id: "company-invitation", title: "Invitación a la Compañía", year: 2024 },
];