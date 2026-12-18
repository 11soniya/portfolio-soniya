import { CgpaEntry, ExposureMilestone, SkillEntry } from "./types";

/**
 * EDITABLE PROGRESSION DATA — THREE PERSISTENT SYSTEMS
 * -----------------------------------------------------------------
 * 1. CGPA_HISTORY: Update `cgpa` with Soniya's actual semester results
 *    and set `isPlaceholder: false`.
 * 2. SKILLS_DATA: Add or edit skills per episode. Skills accumulate
 *    progressively without duplicating earlier entries.
 * 3. EXPOSURE_TIMELINE: Qualitative engineering exposure journey.
 */

export const CGPA_HISTORY: CgpaEntry[] = [
  {
    semesterId: "semester-01",
    semesterLabel: "SEM 01",
    cgpa: 8.35,
    isPlaceholder: true,
    note: "Editable placeholder — replace with Semester 1 actual CGPA in src/data/progressionData.ts",
  },
  {
    semesterId: "semester-02",
    semesterLabel: "SEM 02",
    cgpa: 8.58,
    isPlaceholder: true,
    note: "Editable placeholder — replace with Semester 2 actual CGPA (academic code cracked!)",
  },
  {
    semesterId: "semester-03",
    semesterLabel: "SEM 03",
    cgpa: 8.74,
    isPlaceholder: true,
    note: "Editable placeholder — replace with Semester 3 actual CGPA",
  },
  {
    semesterId: "semester-04",
    semesterLabel: "SEM 04",
    cgpa: 8.91,
    isPlaceholder: true,
    note: "Editable placeholder — replace with Semester 4 actual CGPA",
  },
  {
    semesterId: "semester-05",
    semesterLabel: "SEM 05",
    cgpa: 8.91,
    isPlaceholder: true,
    note: "In Progress — Current CGPA standing (editable placeholder)",
  },
];

export const SKILLS_DATA: SkillEntry[] = [
  // Semester 1: Academic foundations only (no invented programming languages or projects)
  {
    id: "sem1-academic-1",
    label: "Core Academic Foundations (Editable)",
    category: "academic",
    introducedIn: "semester-01",
    accentColor: "#A0A0A0",
    isPlaceholder: true,
  },
  {
    id: "sem1-academic-2",
    label: "Structured Classroom Study",
    category: "academic",
    introducedIn: "semester-01",
    accentColor: "#D4D4D8",
  },
  {
    id: "sem1-academic-3",
    label: "First-Semester Discipline (9–5)",
    category: "mindset",
    introducedIn: "semester-01",
    accentColor: "#94A3B8",
  },

  // Semester 2: Robotics & Practical Mindset
  {
    id: "sem2-robotics",
    label: "Robotics & Hardware Prototyping",
    category: "practical",
    introducedIn: "semester-02",
    accentColor: "#F59E0B",
  },
  {
    id: "sem2-experimentation",
    label: "Hands-On Experimentation",
    category: "practical",
    introducedIn: "semester-02",
    accentColor: "#F97316",
  },
  {
    id: "sem2-teamwork",
    label: "Teamwork Under Competition",
    category: "mindset",
    introducedIn: "semester-02",
    accentColor: "#38BDF8",
  },
  {
    id: "sem2-resilience",
    label: "Learning Through Failure",
    category: "mindset",
    introducedIn: "semester-02",
    accentColor: "#E50914",
  },

  // Semester 3: DSA, Hackathon, SAHYAK
  {
    id: "sem3-critical-thinking",
    label: "Critical Thinking",
    category: "mindset",
    introducedIn: "semester-03",
    accentColor: "#F43F5E",
  },
  {
    id: "sem3-problem-solving",
    label: "Problem Solving",
    category: "engineering",
    introducedIn: "semester-03",
    accentColor: "#38BDF8",
  },
  {
    id: "sem3-collaboration",
    label: "Team Collaboration",
    category: "mindset",
    introducedIn: "semester-03",
    accentColor: "#A855F7",
  },
  {
    id: "sem3-fullstack",
    label: "Full-Stack Development",
    category: "engineering",
    introducedIn: "semester-03",
    accentColor: "#E50914",
  },
  {
    id: "sem3-practical-impl",
    label: "Practical Implementation",
    category: "practical",
    introducedIn: "semester-03",
    accentColor: "#22C55E",
  },
  {
    id: "sem3-pressure",
    label: "Working Under Pressure",
    category: "mindset",
    introducedIn: "semester-03",
    accentColor: "#FBBF24",
  },

  // Semester 4: Idea Machine & AI-Accelerated Building
  {
    id: "sem4-ideation",
    label: "Rapid Product Ideation",
    category: "mindset",
    introducedIn: "semester-04",
    accentColor: "#EC4899",
  },
  {
    id: "sem4-ai-workflows",
    label: "AI-Assisted Prototyping",
    category: "ai-workflow",
    introducedIn: "semester-04",
    accentColor: "#2DD4BF",
  },
  {
    id: "sem4-debugging",
    label: "Debugging & Iteration",
    category: "engineering",
    introducedIn: "semester-04",
    accentColor: "#60A5FA",
  },
  {
    id: "sem4-freelance",
    label: "Client Freelance Delivery",
    category: "practical",
    introducedIn: "semester-04",
    accentColor: "#F59E0B",
  },

  // Semester 5: Ongoing
  {
    id: "sem5-current-stack",
    label: "Production Systems (Editable)",
    category: "engineering",
    introducedIn: "semester-05",
    accentColor: "#E50914",
    isPlaceholder: true,
  },
  {
    id: "sem5-creative-eng",
    label: "Creative Engineering",
    category: "engineering",
    introducedIn: "semester-05",
    accentColor: "#F472B6",
  },
];

export const EXPOSURE_TIMELINE: ExposureMilestone[] = [
  {
    episodeId: "semester-01",
    semesterLabel: "SEM 01",
    phaseTitle: "Classroom Learning",
    description:
      "9 AM to 5 PM lecture routine, avoiding backlogs, zero practical exposure — yet.",
    highlightTag: "Theory & Routine",
  },
  {
    episodeId: "semester-02",
    semesterLabel: "SEM 02",
    phaseTitle: "Robotics & Competitions",
    description:
      "Joined Innovation Studio; competed at IIT Ropar, Intra-College, and won First Runner-Up at NIT Kurukshetra.",
    highlightTag: "Hardware & Arena",
  },
  {
    episodeId: "semester-03",
    semesterLabel: "SEM 03",
    phaseTitle: "Hackathon & Full-Stack App",
    description:
      "Built SAHYAK for women's safety at the Rishihood University Hackathon and reached the Finals.",
    highlightTag: "First Real Build",
  },
  {
    episodeId: "semester-04",
    semesterLabel: "SEM 04",
    phaseTitle: "Independent Projects, AI & Freelancing",
    description:
      "Turned everyday observations into shipped applications using AI-accelerated engineering and client work.",
    highlightTag: "The Idea Machine",
  },
  {
    episodeId: "semester-05",
    semesterLabel: "SEM 05",
    phaseTitle: "Additional Freelance & Problem-Solving",
    description:
      "Ongoing semester — building real-world solutions, freelance engagements, and creative technology.",
    highlightTag: "In Progress",
  },
];
