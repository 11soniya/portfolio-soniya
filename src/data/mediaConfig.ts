import { MediaAssetEntry } from "./types";

/**
 * CENTRAL MEDIA CONFIGURATION
 * ---------------------------------------------------------
 * All visual assets for THE DEVELOPER are registered here.
 * Cinematic placeholder film stills live in `public/media/*.jpg`.
 * To swap in Soniya's personal photos or MP4 screen recordings later:
 * 1. Place files in `public/media/...`
 * 2. Update `kind` ("image" | "video") and `src` below.
 */
export const MEDIA_CONFIG: Record<string, MediaAssetEntry> = {
  "hero-trailer": {
    key: "hero-trailer",
    kind: "image",
    src: "/media/hero-soniya-clean.jpg",
    posterSrc: "/media/hero-soniya-clean.jpg",
    placeholderLabel: "HERO SERIES STILL (REPLACE WITH PERSONAL PHOTO / REEL)",
    fallbackSceneType: "css-hero-stage",
    notes: "Clean text-free full-bleed Netflix series title background featuring Soniya.",
  },
  "prequel-bedroom": {
    key: "prequel-bedroom",
    kind: "image",
    src: "/media/prequel-packing.jpg",
    placeholderLabel: "BEDROOM PACKING SCENE (REPLACE WITH PHOTO/VIDEO)",
    fallbackSceneType: "svg-bedroom-suitcase",
    notes: "Scene 2 (Prequel): Suitcase, books, college bag & packing.",
  },
  "prequel-station": {
    key: "prequel-station",
    kind: "image",
    src: "/media/ep00-prequel-station.png",
    placeholderLabel: "INDIAN RAILWAY STATION (REPLACE WITH PHOTO/VIDEO)",
    fallbackSceneType: "svg-railway-station",
    notes: "Episode 00 Thumbnail & Scene 4: Cloudy rainy Indian railway platform.",
  },
  "prequel-train": {
    key: "prequel-train",
    kind: "video",
    src: null,
    posterSrc: "/media/ep00-prequel-station.jpg",
    placeholderLabel: "PASSING TRAIN WIPE (REPLACE WITH TRAIN CLIP)",
    fallbackSceneType: "svg-train-pass",
    notes: "Scene 5 (Prequel): Horizontal passing train transition.",
  },
  "sem1-classroom": {
    key: "sem1-classroom",
    kind: "image",
    src: "/media/ep01-classroom-era.png",
    placeholderLabel: "SEMESTER 01 CLASSROOM (REPLACE WITH COLLEGE PHOTO)",
    fallbackSceneType: "svg-classroom-routine",
    notes: "Episode 01 Thumbnail & Scenes: 9 AM to 5 PM classroom era.",
  },
  "sem2-innovation-studio": {
    key: "sem2-innovation-studio",
    kind: "image",
    src: "/media/ep02-robotics-era.png",
    placeholderLabel: "INNOVATION STUDIO LAB (REPLACE WITH CLUB FOOTAGE)",
    fallbackSceneType: "svg-robotics-lab",
    notes: "Episode 02: Robotics club Innovation Studio introduction.",
  },
  "sem2-iit-ropar": {
    key: "sem2-iit-ropar",
    kind: "image",
    src: "/media/ep02-robotics-arena.jpg",
    placeholderLabel: "IIT ROPAR ARENA (REPLACE WITH COMPETITION CLIP)",
    fallbackSceneType: "svg-arena-ropar",
    notes: "Episode 02: Competition 01 at IIT Ropar.",
  },
  "sem2-intra-college": {
    key: "sem2-intra-college",
    kind: "image",
    src: "/media/ep02-robotics-arena.jpg",
    placeholderLabel: "INTRA-COLLEGE COMPETITION (REPLACE WITH CLIP)",
    fallbackSceneType: "svg-arena-intra",
    notes: "Episode 02: Competition 02 intra-college attempt.",
  },
  "sem2-nit-kurukshetra": {
    key: "sem2-nit-kurukshetra",
    kind: "image",
    src: "/media/ep02-robotics-arena.jpg",
    placeholderLabel: "NIT KURUKSHETRA PODIUM (REPLACE WITH WIN PHOTO/CLIP)",
    fallbackSceneType: "svg-arena-nit",
    notes: "Episode 02 Thumbnail & Scene: First Runner-Up at NIT Kurukshetra.",
  },
  "sem3-hackathon": {
    key: "sem3-hackathon",
    kind: "image",
    src: "/media/ep03-sahyak-hackathon.jpg",
    placeholderLabel: "RISHIIHOOD HACKATHON (REPLACE WITH TEAM PHOTO)",
    fallbackSceneType: "svg-hackathon-stage",
    notes: "Episode 03 Thumbnail & Scene: Hackathon at Rishihood University.",
  },
  "project-sahyak-demo": {
    key: "project-sahyak-demo",
    kind: "image",
    src: "/media/sahayak.png",
    placeholderLabel: "SAHAYAK COVER IMAGE",
    fallbackSceneType: "interactive-sahyak-phone",
    notes: "Episode 03 & Projects Showcase: Sahayak.",
  },
  "project-toonverse-ai": {
    key: "project-toonverse-ai",
    kind: "image",
    src: "/media/toonverse-ai.png",
    placeholderLabel: "TOONVERSE AI COVER IMAGE",
    fallbackSceneType: "interactive-idea-ai",
    notes: "Projects Showcase: Toonverse AI.",
  },
  "project-creatorfind": {
    key: "project-creatorfind",
    kind: "image",
    src: "/media/creatorfind.png",
    placeholderLabel: "CREATORFIND COVER IMAGE",
    fallbackSceneType: "interactive-idea-ai",
    notes: "Projects Showcase: CreatorFind.",
  },
  "project-reactlab": {
    key: "project-reactlab",
    kind: "image",
    src: "/media/reactlab.png",
    placeholderLabel: "REACTLAB COVER IMAGE",
    fallbackSceneType: "interactive-ongoing-lab",
    notes: "Projects Showcase: ReactLab.",
  },
  "project-college-winds": {
    key: "project-college-winds",
    kind: "image",
    src: "/media/college-winds.png",
    placeholderLabel: "COLLEGE WINDS COVER IMAGE",
    fallbackSceneType: "interactive-ongoing-lab",
    notes: "Projects Showcase: College Winds.",
  },
  "project-astra-drobotics": {
    key: "project-astra-drobotics",
    kind: "image",
    src: "/media/astra-drobotics.png",
    placeholderLabel: "ASTRA DROBOTICS COVER IMAGE",
    fallbackSceneType: "interactive-freelance-ops",
    notes: "Projects Showcase: Astra Drobotics.",
  },
  "sem4-environments": {
    key: "sem4-environments",
    kind: "image",
    src: "/media/ep04-idea-machine.jpg",
    placeholderLabel: "EVERYDAY OBSERVATION MONTAGE (REPLACE WITH PHOTOS)",
    fallbackSceneType: "svg-idea-environments",
    notes: "Episode 04 Thumbnail & Scene: Cafe & everyday ideation.",
  },
  "project-sem4-a-demo": {
    key: "project-sem4-a-demo",
    kind: "image",
    src: "/media/ep04-idea-machine.jpg",
    placeholderLabel: "SEM 4 PROJECT A (REPLACE WITH SCREEN RECORDING)",
    fallbackSceneType: "interactive-idea-ai",
    notes: "Episode 04 & Archive: First Semester 4 project.",
  },
  "project-sem4-freelance-demo": {
    key: "project-sem4-freelance-demo",
    kind: "image",
    src: "/media/ep04-idea-machine.jpg",
    placeholderLabel: "SEM 4 FREELANCE BUILD (REPLACE WITH SCREEN RECORDING)",
    fallbackSceneType: "interactive-freelance-ops",
    notes: "Episode 04 & Archive: Semester 4 freelance project.",
  },
  "project-sem5-demo": {
    key: "project-sem5-demo",
    kind: "image",
    src: "/media/ep05-still-building.jpg",
    placeholderLabel: "SEM 5 ONGOING BUILD (REPLACE WITH SCREEN RECORDING)",
    fallbackSceneType: "interactive-ongoing-lab",
    notes: "Episode 05 Thumbnail & Archive: Current semester ongoing work.",
  },
  "finale-creative": {
    key: "finale-creative",
    kind: "image",
    src: "/media/ep06-finale-creative.jpg",
    placeholderLabel: "FINALE CREATIVE SIDE (REPLACE WITH PERSONAL STILL)",
    fallbackSceneType: "css-hero-stage",
    notes: "Episode 06 Thumbnail & Finale Montage.",
  },
};

export function getMediaAsset(key: string): MediaAssetEntry {
  return (
    MEDIA_CONFIG[key] ?? {
      key,
      kind: "image",
      src: null,
      placeholderLabel: `MEDIA PLACEHOLDER (${key})`,
      fallbackSceneType: "abstract",
      notes: "Unregistered media key.",
    }
  );
}
