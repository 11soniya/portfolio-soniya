export interface EventDateInfo {
  /** Primary display token, e.g. "Mar" or "15" */
  primary: string;
  /** Secondary display token, e.g. "2025" */
  secondary: string;
}

export interface JourneyEventItem {
  id: string;
  chapterTag: string;
  /** Film strip compact caption title */
  title: string;
  /** Film strip companion label */
  subtitle: string;
  /** Full event or competition name for detail card */
  eventName: string;
  /** University, institution, or venue */
  location: string;
  /** Verified date (omitted when no exact verified date exists) */
  date?: EventDateInfo;
  /** Verified achievement or participation status */
  achievement: string;
  /** Optional individual certificate URL or file path */
  certificateUrl?: string;
  /** Main event photograph (null until supplied) */
  photoUrl: string | null;
  /** Optional companion still for second frame in strip */
  sidePhotos?: [string | null, string | null];
  photoAlt?: string;
}

export const JOURNEY_EXPERIENCES: JourneyEventItem[] = [
  {
    id: "exp-iit-ropar",
    chapterTag: "01 · SEM 02",
    title: "IIT Ropar — Robotics",
    subtitle: "IIT Ropar · Robotics Competition",
    eventName: "IIT Ropar — Robotics Competition",
    location: "IIT Ropar",
    achievement: "Participated",
    certificateUrl: "https://drive.google.com/file/d/1zOOpoQVgUp5GuTMTN3YFTIY59r0hZMwA/view?usp=sharing",
    photoUrl: "/media/events/event-01-iit-ropar.gif",
  },
  {
    id: "exp-cognitia",
    chapterTag: "02 · SEM 02",
    title: "Cognitia — Intra-College",
    subtitle: "Intra-College · Robotics",
    eventName: "Cognitia — Intra-College Competition",
    location: "Intra-College Robotics Arena",
    achievement: "Participated",
    certificateUrl: "",
    photoUrl: "/media/events/event-02-cognitia.gif",
  },
  {
    id: "exp-nit-kurukshetra",
    chapterTag: "03 · MAR 2025",
    title: "NIT Kurukshetra — Techspardha",
    subtitle: "National Robotics · 2nd Position",
    eventName: "National-Level Robotics Competition, Techspardha'25",
    location: "NIT Kurukshetra",
    date: { primary: "Mar", secondary: "2025" },
    achievement: "First Runner-Up · 2nd Position",
    certificateUrl:
      "https://drive.google.com/file/d/17CIGMe03flmisdgK9nX31WGpCSC-3R12/view?usp=sharing",
    photoUrl: "/media/events/event-03-nit-kurukshetra.gif",
  },
  {
    id: "exp-paranox-rishihood",
    chapterTag: "04 · OCT 2025",
    title: "Paranox 2.0 Hackathon",
    subtitle: "Rishihood University · Finalist",
    eventName: "Paranox 2.0 Hackathon",
    location: "Rishihood University",
    date: { primary: "Oct", secondary: "2025" },
    achievement: "Finalist · Top 1% among 20,000+",
    certificateUrl:
      "https://drive.google.com/file/d/1aYjBSnjRchwBfiY5vzqWqeMZbSF3Dmgo/view?usp=sharing",
    photoUrl: "/media/events/event-04-paranox.gif",
  },
  {
    id: "exp-rexia-starhacks",
    chapterTag: "05 · MAY 2026",
    title: "Rexia '26 — StarHacks 1.0",
    subtitle: "Starex University · 1st Runner-Up",
    eventName: "StarHacks 1.0, Rexia'26",
    location: "Starex University",
    date: { primary: "May", secondary: "2026" },
    achievement: "1st Runner-Up",
    certificateUrl: "https://drive.google.com/file/d/15JNPUsJ7xDouEHOCazFhdXTmE_6A9PIx/view?usp=sharing",
    photoUrl: "/media/events/event-05-rexia-starhacks.gif",
  },
  {
    id: "exp-techspan-prompt",
    chapterTag: "06 · MAR 2026",
    title: "Prompt to Pixel — Techspan '26",
    subtitle: "Bharati Vidyapeeth · 1st Position",
    eventName: "Prompt to Pixel, Renaissance Techspan'26",
    location: "Bharati Vidyapeeth",
    date: { primary: "Mar", secondary: "2026" },
    achievement: "1st Position",
    certificateUrl: "https://drive.google.com/file/d/1wfTxrezqaUZyjmufwndYDLNy_lahuVYh/view?usp=sharing",
    photoUrl: "/media/events/event-06-techspan.gif",
  },
  {
    id: "exp-neo-colab",
    chapterTag: "07 · APR 2026",
    title: "Neo Colab — Coding Challenge",
    subtitle: "Intra-University · Top 30",
    eventName: "Intra-University Coding Challenge",
    location: "Neo Colab",
    date: { primary: "Apr", secondary: "2026" },
    achievement: "Top 30",
    certificateUrl:
      "https://drive.google.com/file/d/1gJITNtQS7Ru80d8dza_G8sW__sDJNgya/view?usp=drive_link",
    photoUrl: "/media/events/event-07-neo-colab.gif",
  },
];
