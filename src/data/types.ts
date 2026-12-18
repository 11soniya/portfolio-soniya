export type EpisodeId =
  | "prequel"
  | "semester-01"
  | "semester-02"
  | "semester-03"
  | "semester-04"
  | "semester-05"
  | "finale";

export type ViewMode = "home" | "watch" | "archive" | "about";

export type AmbientTrackId =
  | "none"
  | "night-room"
  | "rain-station"
  | "classroom-hum"
  | "robotics-lab"
  | "hackathon-pulse"
  | "cafe-lofi"
  | "finale-horizon";

export type MusicMood =
  | "none"
  | "ambient-intro"
  | "dreamy-piano"
  | "tense-tick"
  | "robotics-drive"
  | "triumph-swell"
  | "comedic-rewind"
  | "glitch-bass"
  | "idea-spark"
  | "ongoing-pulse"
  | "finale-anthem";

export type SfxType =
  | "netflix-tudum"
  | "click"
  | "whoosh"
  | "doodle-pop"
  | "train-horn"
  | "impact-thud"
  | "rewind-zip"
  | "comedic-boing"
  | "glitch-zap"
  | "typewriter-tick"
  | "success-chime";

export type SceneTransitionType =
  | "cut"
  | "fade-black"
  | "whip"
  | "zoom-punch"
  | "train-wipe"
  | "rewind";

export interface SceneDefinition {
  id: string;
  title: string;
  durationMs: number;
  voiceover: string;
  subtitle?: string;
  ambientCue?: AmbientTrackId;
  musicCue?: MusicMood;
  transition?: SceneTransitionType;
  interactiveHint?: string;
}

export interface EpisodeMeta {
  id: EpisodeId;
  numberLabel: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  synopsis: string;
  eraLabel: string;
  accentNote: string;
  thumbnailMediaKey: string;
  heroMediaKey: string;
  semesterNumber?: number;
  isOngoing?: boolean;
  scenes: SceneDefinition[];
}

export interface CgpaEntry {
  semesterId: EpisodeId;
  semesterLabel: string;
  cgpa: number;
  isPlaceholder: boolean;
  note: string;
}

export interface SkillEntry {
  id: string;
  label: string;
  category: "academic" | "practical" | "engineering" | "ai-workflow" | "mindset";
  introducedIn: EpisodeId;
  accentColor: string;
  isPlaceholder?: boolean;
}

export interface ExposureMilestone {
  episodeId: EpisodeId;
  semesterLabel: string;
  phaseTitle: string;
  description: string;
  highlightTag: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  /** Enormous uppercase title displayed behind the image in the scroll showcase */
  showcaseName?: string;
  /** Main editable cover/screenshot image path (e.g. "/media/proj-sahyak-cover.jpg") */
  coverImage: string;
  /** Optional additional screenshots for future expansion */
  additionalImages?: string[];
  /** Concise 2–3-line editorial summary shown in the project detail modal */
  description?: string;
  tagline: string;
  category: "Hackathon" | "Freelance" | "Personal" | "Experiment";
  semesterIntroduced: string;
  episodeId: EpisodeId;
  problemStatement: string;
  solution: string;
  technologies: string[];
  architecture: string[];
  contribution: string;
  demoType: "sahyak" | "idea-ai" | "freelance-ops" | "ongoing-lab";
  mediaKey: string;
  githubUrl: string;
  liveUrl: string;
  isPlaceholder: boolean;
  featured?: boolean;
}

export interface MediaAssetEntry {
  key: string;
  kind: "video" | "image" | "audio";
  /** Put your real asset inside /public/media/... and set src to '/media/your-file.mp4' */
  src: string | null;
  posterSrc?: string | null;
  placeholderLabel: string;
  fallbackSceneType: string;
  notes: string;
}
