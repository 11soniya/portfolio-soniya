import { ProjectItem } from "./types";

/**
 * EDITABLE PROJECTS DATA & SHOWCASE CONFIGURATION
 * -----------------------------------------------------------------
 * Listed Projects:
 * 1. Toonverse AI      -> public/media/toonverse-ai.png
 * 2. CreatorFind       -> public/media/creatorfind.png
 * 3. ReactLab          -> public/media/reactlab.png
 * 4. Sahayak           -> public/media/sahayak.png
 * 5. College Winds     -> public/media/college-winds.png
 * 6. Astra Drobotics   -> public/media/astra-drobotics.png
 *
 * Replace `liveUrl` with each project's real deployed `https://...` URL
 * to display the "VIEW LIVE PROJECT ↗" button in the detail modal.
 * Add verified technology tags inside `technologies`.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "toonverse-ai",
    title: "Toonverse AI",
    showcaseName: "TOONVERSE AI",
    coverImage: "/media/toonverse-ai.png",
    additionalImages: [],
    description:
      "Turns study notes into visual comics and interactive game-arena challenges, combining missions, quiz battles, and speed challenges inside one creative learning dashboard.",
    tagline: "Creative comic-based learning dashboard",
    category: "Personal",
    semesterIntroduced: "Semester 04",
    episodeId: "semester-04",
    problemStatement: "",
    solution: "",
    technologies: [],
    architecture: [],
    contribution: "",
    demoType: "idea-ai",
    mediaKey: "project-toonverse-ai",
    githubUrl: "",
    liveUrl: "https://toonverse-ai.vercel.app/",
    isPlaceholder: false,
    featured: true,
  },
  {
    id: "creatorfind",
    title: "CreatorFind",
    showcaseName: "CREATORFIND",
    coverImage: "/media/creatorfind.png",
    additionalImages: [],
    description:
      "Streamlines creator discovery and outreach management by tracking discovered channels, email campaigns, and sheet sync runs from a single performance dashboard.",
    tagline: "Creator discovery and outreach tracker",
    category: "Personal",
    semesterIntroduced: "Semester 04",
    episodeId: "semester-04",
    problemStatement:
      "[Editable Placeholder — Creator discovery & outreach bottleneck]",
    solution:
      "[Editable Placeholder — Unified creator discovery, email tracking, and campaign dashboard]",
    technologies: [],
    architecture: [
      "[Editable Placeholder: Discovery & Sheet Sync Pipeline]",
      "[Editable Placeholder: Campaign Outreach Tracker]",
    ],
    contribution: "",
    demoType: "idea-ai",
    mediaKey: "project-creatorfind",
    githubUrl: "",
    liveUrl: "https://createrfind.vercel.app/",
    isPlaceholder: false,
  },
  {
    id: "reactlab",
    title: "ReactLab",
    showcaseName: "REACTLAB",
    coverImage: "/media/reactlab.png",
    additionalImages: [],
    description:
      "An interactive browser playground for React where developers create, edit, run, and manage React practicals side by side with live output.",
    tagline: "Interactive browser playground for React",
    category: "Experiment",
    semesterIntroduced: "Semester 04",
    episodeId: "semester-04",
    problemStatement:
      "[Editable Placeholder — Friction setting up isolated React practical experiments]",
    solution:
      "[Editable Placeholder — Side-by-side browser code editor and live output runner]",
    technologies: ["React"],
    architecture: [
      "[Editable Placeholder: Practical Workspace Manager]",
      "[Editable Placeholder: Live Component Preview Engine]",
    ],
    contribution: "",
    demoType: "ongoing-lab",
    mediaKey: "project-reactlab",
    githubUrl: "",
    liveUrl: "https://react-lab-tan.vercel.app/",
    isPlaceholder: false,
  },
  {
    id: "sahyak",
    title: "Sahayak",
    showcaseName: "SAHAYAK",
    coverImage: "/media/sahayak.png",
    additionalImages: [],
    description:
      "A women's safety web and mobile companion built for the Rishihood University Hackathon, delivering instant alerts, live location sharing, and immediate emergency support.",
    tagline: "Women's Safety Application — Rishihood University Hackathon Finalist",
    category: "Hackathon",
    semesterIntroduced: "Semester 03",
    episodeId: "semester-03",
    problemStatement:
      "Triggered by disturbing women's safety incidents across India, we wanted to bridge the critical gap between distress in public spaces and immediate, reliable response.",
    solution:
      "[Editable Placeholder] A mobile-first rapid-response safety companion designed for quick SOS triggers, live situational awareness, and trusted-contact escalation.",
    technologies: [],
    architecture: [
      "[Editable] Client App Layer -> Instant Trigger & Telemetry Capture",
      "[Editable] API Gateway -> Incident Session & Alert Dispatch",
      "[Editable] Database Layer -> Trusted Contacts & Safety Logs",
      "[Editable] Real-Time Channel -> Live Location & Status Sync",
    ],
    contribution:
      "[Editable Placeholder] Co-architected the full-stack workflow, built core user-facing application flows, and collaborated under hackathon time pressure to reach the Finals.",
    demoType: "sahyak",
    mediaKey: "project-sahyak-demo",
    githubUrl: "",
    liveUrl: "https://frontend-phi-lemon-26.vercel.app/",
    isPlaceholder: false,
    featured: true,
  },
  {
    id: "college-winds",
    title: "College Winds",
    showcaseName: "COLLEGE WINDS",
    coverImage: "/media/college-winds.png",
    additionalImages: [],
    description:
      "A cross-campus student network designed to help college students chat, collaborate, and find peers beyond a single campus.",
    tagline: "Cross-campus student collaboration platform",
    category: "Personal",
    semesterIntroduced: "Semester 05",
    episodeId: "semester-05",
    problemStatement: "",
    solution: "",
    technologies: [],
    architecture: [],
    contribution: "",
    demoType: "ongoing-lab",
    mediaKey: "project-college-winds",
    githubUrl: "",
    liveUrl: "https://collagewinds.dev/",
    isPlaceholder: false,
  },
  {
    id: "astra-drobotics",
    title: "Astra Drobotics",
    showcaseName: "ASTRA DROBOTICS",
    coverImage: "/media/astra-drobotics.png",
    additionalImages: [],
    description:
      "An indigenous drone and robotics technology showcase presenting autonomous aerial hardware engineering and mission systems.",
    tagline: "Indigenous drone and robotics technology platform",
    category: "Freelance",
    semesterIntroduced: "Semester 05",
    episodeId: "semester-05",
    problemStatement: "",
    solution: "",
    technologies: [],
    architecture: [],
    contribution: "",
    demoType: "freelance-ops",
    mediaKey: "project-astra-drobotics",
    githubUrl: "",
    liveUrl: "https://www.astradrobotics.in/",
    isPlaceholder: false,
  },
];
