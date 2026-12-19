export interface AchievementItem {
  id: string;
  title: string;
  venue: string;
  result: string;
  certificateUrl?: string;
}

export const PROFILE_DATA = {
  protagonistName: "Soniya",
  seriesTitle: "THE DEVELOPER",
  seriesTagline: "AN ORIGINAL INTERACTIVE SERIES",
  synopsis: "One journey. Multiple transformations. An unfinished story.",
  seasonBadge: "SEASON 1 • 7 EPISODES • INTERACTIVE DOCUMENTARY",
  maturityRating: "U/A 13+",
  releaseYear: "2026",
  profilePhoto: "/media/id-card-photo.jpg",

  /** Personal identity details (editable) */
  identity: {
    name: "Soniya",
    /** Replace with actual age when desired */
    age: "—",
    degree: "Bachelor of Technology",
    program: "Computer Science & Engineering",
    institution: "Lovely Professional University",
    currentCgpa: "8.67",
  },

  /** Real links from Soniya's Resume PDF (add Instagram / X / YouTube URLs anytime) */
  contact: {
    email: "soniya041114@gmail.com",
    github: "https://github.com/11soniya",
    linkedin: "https://www.linkedin.com/in/soniya-dalal11",
    instagram: "",
    x: "",
    youtube: "",
    resumeUrl: "/Soniya-Resume.pdf",
    location: "India • Currently in Semester 5",
    isPlaceholder: false,
  },

  aboutBio:
    "I'm Soniya — a builder, robotics competitor, hackathon finalist, and full-stack developer documenting how a nervous first-semester student playing it safe evolved into an engineer turning everyday observations into shipped products.",

  highlights: [
    "Member of Innovation Studio (Robotics Club)",
    "Second Position — National-Level Robotics Competition (NIT Kurukshetra)",
    "Finalist — Paranox 2.0 Hackathon at Rishihood University (Sahayak)",
    "Top 30 — Intra-University Coding Challenge (Neo Colab)",
  ],

  /** Verified achievements from Soniya's Resume & attached screenshot; add `certificateUrl` when available */
  achievements: [
    {
      id: "starhacks-rexia",
      title: "StarHacks 1.0, Rexia'26",
      venue: "Starex University",
      result: "1st Runner-Up",
      certificateUrl:
        "https://drive.google.com/file/d/15JNPUsJ7xDouEHOCazFhdXTmE_6A9PIx/view?usp=sharing",
    },
    {
      id: "neo-colab-coding",
      title: "Intra-University Coding Challenge",
      venue: "Neo Colab",
      result: "Top 30",
      certificateUrl:
        "https://drive.google.com/file/d/1gJITNtQS7Ru80d8dza_G8sW__sDJNgya/view?usp=drive_link",
    },
    {
      id: "prompt-to-pixel",
      title: "Prompt to Pixel, Renaissance Techspan'26",
      venue: "Bharati Vidyapeeth",
      result: "1st Position",
      certificateUrl:
        "https://drive.google.com/file/d/1wfTxrezqaUZyjmufwndYDLNy_lahuVYh/view?usp=sharing",
    },
    {
      id: "paranox-hackathon",
      title: "Paranox 2.0 Hackathon",
      venue: "Rishihood University",
      result: "Finalist · Top 1% among 20,000+",
      certificateUrl:
        "https://drive.google.com/file/d/1aYjBSnjRchwBfiY5vzqWqeMZbSF3Dmgo/view?usp=sharing",
    },
    {
      id: "nit-kkr-robotics",
      title: "National-Level Robotics Competition, Techspardha'25",
      venue: "NIT Kurukshetra",
      result: "2nd Position",
      certificateUrl:
        "https://drive.google.com/file/d/17CIGMe03flmisdgK9nX31WGpCSC-3R12/view?usp=sharing",
    },
  ] as AchievementItem[],

  resume: {
    headline: "Full-Stack Developer • Robotics Builder • Creative Technologist",
    education: {
      degree: "Bachelor of Technology in Computer Science and Engineering",
      institution: "Lovely Professional University",
      timeline: "Aug 2024 – Present",
    },
    achievements: [
      "Second Position at National-Level Robotics Competition — NIT Kurukshetra (Mar 2025)",
      "Finalist Recognition at Paranox 2.0 Hackathon — Sahayak, Rishihood University (Oct 2025)",
      "Top 30 Participants in Intra-University Coding Challenge — Neo Colab (Apr 2026)",
    ],
  },
};
