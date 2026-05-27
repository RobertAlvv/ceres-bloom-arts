export type ClassItem = {
  id: string;
  title: string;
  teacher: string;
  level: "Initiate" | "Intermediate" | "Advanced" | "Company";
  discipline: "Ballet" | "Contemporary" | "Jazz" | "Repertoire";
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
  tier: "Academy Member",
  discipline: "Contemporary & Ballet",
  level: "Advanced",
  joinedYear: 2023,
  attendance: 0.85,
  classesLeft: 12,
  streak: 7,
};

export const classes: ClassItem[] = [
  {
    id: "contemporary-iii",
    title: "Contemporary III",
    teacher: "Maestro Julian Vance",
    level: "Advanced",
    discipline: "Contemporary",
    studio: "Studio A",
    schedule: "Mon · Wed · Fri — 16:30",
    nextSession: "Today, 16:30",
    description:
      "An advanced study of release technique and floor work, weaving breath, gravity, and choreographic phrasing into a personal vocabulary of movement.",
    objectives: [
      "Refine spinal articulation and weighted transitions",
      "Develop choreographic memory across long phrases",
      "Cultivate musicality and dynamic range",
    ],
    attendance: 0.92,
  },
  {
    id: "classical-ballet",
    title: "Classical Ballet IV",
    teacher: "Madame Beatrice Laurent",
    level: "Advanced",
    discipline: "Ballet",
    studio: "Studio II",
    schedule: "Tue · Thu — 09:30",
    nextSession: "Tomorrow, 09:30",
    description:
      "A devoted barre and centre practice rooted in the French school, polishing line, port de bras, and adagio.",
    objectives: [
      "Achieve clarity of line in adagio",
      "Strengthen pointework endurance",
      "Refine épaulement and musical phrasing",
    ],
    attendance: 0.88,
  },
  {
    id: "repertoire",
    title: "Company Repertoire",
    teacher: "Maestra Inés Cassel",
    level: "Company",
    discipline: "Repertoire",
    studio: "Grand Hall",
    schedule: "Sat — 11:00",
    nextSession: "Sat, 11:00",
    description:
      "Rehearsals for the seasonal showcase. Excerpts from neoclassical and contemporary repertoire selected from the CERES archive.",
    objectives: [
      "Embody the choreographic intent",
      "Synchronise ensemble timing",
      "Prepare for the Vernal Gala",
    ],
    attendance: 0.78,
  },
  {
    id: "jazz-foundations",
    title: "Jazz Foundations",
    teacher: "Sr. Mateo Oliva",
    level: "Intermediate",
    discipline: "Jazz",
    studio: "Studio B",
    schedule: "Wed — 18:00",
    nextSession: "Wed, 18:00",
    description:
      "Lyrical jazz with a classical sensibility — isolations, syncopation, and stylised expression.",
    objectives: [
      "Strengthen rhythmic precision",
      "Expand performative quality",
      "Build sustained core stamina",
    ],
    attendance: 0.81,
  },
];

export const featuredEvent = {
  id: "laurel-gala",
  title: "The Laurel Gala",
  date: "October 24",
  location: "Main Stage",
  description:
    "An evening of neoclassical performance. Rehearsals begin Saturday in the Grand Hall.",
};

export const quote = {
  text: "Movement is the song of the body, a silent language of the soul.",
  author: "Martha Graham",
};

export const achievements = [
  { id: "first-recital", title: "First Recital", year: 2023 },
  { id: "30-day-streak", title: "30 Days of Practice", year: 2024 },
  { id: "company-invitation", title: "Company Invitation", year: 2024 },
];