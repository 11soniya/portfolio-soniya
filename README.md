# THE DEVELOPER — An Interactive Netflix-Inspired Original Series

An interactive cinematic documentary portfolio for **Soniya**, built with Next.js (App Router), React, TypeScript, Tailwind CSS, GSAP, Framer Motion, React Three Fiber (Three.js), Zustand, and Lucide React.

---

## 1. How to Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For a production build:

```bash
npm run build
npm run start
```

---

## 2. Project Architecture

```text
src/
  app/              # App Router layout, global styles, and HomePage entry
  components/
    navigation/     # TopNav (Home, Episodes, Projects, About, Resume/Watch)
    netflix/        # OpeningSequence, HeroLanding, HeroBackground3D, MoreInfoModal, Resume & Contact modals
    player/         # CinematicPlayer, SceneRenderer, MediaSlot, HandwrittenDoodle, EpisodeSelectorOverlay
    progression/    # CgpaReveal, SkillsCloud, ExposureTimeline, ProgressionDashboard
    projects/       # EngineeringArchive (3D perspective carousel) & ProjectDemoMockup
  episodes/
    prequel/        # Episode 00: Before It All Began
    semester-01/    # Episode 01: The Classroom Era
    semester-02/    # Episode 02: The First Taste of Reality (+ CGPA Rewind Flashback)
    semester-03/    # Episode 03: The First Real Build (DSA + Rishihood Hackathon + SAHYAK)
    semester-04/    # Episode 04: The Idea Machine (Observations + AI Accelerator + 2 Projects)
    semester-05/    # Episode 05: Still Building (Ongoing)
    finale/         # Episode 06: The Creative Side & Final Call to Action
  data/             # All editable content, media placeholders, CGPA, skills, projects, profile
  hooks/            # useAudioEngine (4-channel Web Audio + local VO fallback) & useKeyboardShortcuts
  store/            # Zustand store with localStorage Continue-Watching & preference persistence
  styles/           # Film grain, glassmorphism, glitch, and reduced-motion styles
```

---

## 3. How to Replace Placeholder Images

1. Place your real photos inside `public/media/` (for example, `public/media/prequel-packing.jpg` or `public/media/railway-station.jpg`).
2. Open `src/data/mediaConfig.ts`.
3. Find the matching media key (e.g., `"prequel-bedroom"`, `"prequel-station"`, `"sem1-classroom"`, `"sem3-hackathon"`) and set `src`:

```ts
"prequel-bedroom": {
  key: "prequel-bedroom",
  kind: "image",
  src: "/media/prequel-packing.jpg",
  ...
}
```

The `MediaSlot` component automatically swaps out the SVG/CSS fallback for your photo without modifying any scene code.

---

## 4. How to Add Actual Videos

1. Place your `.mp4` or `.webm` clips (and optional poster `.jpg` images) in `public/media/`.
2. Open `src/data/mediaConfig.ts`.
3. Update `src` (and optionally `posterSrc`) on any `"video"` entry such as `"hero-trailer"`, `"prequel-train"`, `"sem2-nit-kurukshetra"`, or `"project-sahyak-demo"`:

```ts
"project-sahyak-demo": {
  key: "project-sahyak-demo",
  kind: "video",
  src: "/media/sahyak-walkthrough.mp4",
  posterSrc: "/media/sahyak-poster.jpg",
  ...
}
```

---

## 5. How to Edit CGPA

1. Open `src/data/progressionData.ts`.
2. Edit `CGPA_HISTORY`:

```ts
{
  semesterId: "semester-01",
  semesterLabel: "SEM 01",
  cgpa: 8.35, // <-- Replace with Soniya's actual CGPA
  isPlaceholder: false,
  note: "Actual Semester 1 CGPA",
}
```

Both the Semester 2 CGPA flashback digits and the persistent CGPA Progression system read directly from `CGPA_HISTORY`.

---

## 6. How to Add or Edit Skills

1. Open `src/data/progressionData.ts`.
2. Add or edit entries inside `SKILLS_DATA`, specifying `introducedIn` (e.g., `"semester-01"`, `"semester-03"`, `"semester-05"`):

```ts
{
  id: "sem5-nextjs",
  label: "Next.js & TypeScript",
  category: "engineering",
  introducedIn: "semester-05",
  accentColor: "#E50914",
}
```

Skills automatically accumulate across episodes without duplicating earlier skills.

---

## 7. How to Update Projects & Profile Links

- **Projects**: Open `src/data/projectsData.ts` and update `PROJECTS_DATA` (`problemStatement`, `solution`, `technologies`, `architecture`, `contribution`, `githubUrl`, `liveUrl`, and set `isPlaceholder: false`).
- **Profile, Resume & Contact**: Open `src/data/profileData.ts` and update email, GitHub, LinkedIn, education details, and `resumeUrl` (e.g., `"/resume.pdf"` placed in `public/resume.pdf`).

---

## 8. How to Add a New Semester (e.g., Semester 06)

1. Add `"semester-06"` to `EpisodeId` in `src/data/types.ts`.
2. Add `"semester-06"` to `EPISODES_ORDER` and `EPISODES_DATA` in `src/data/episodesData.ts` (before `"finale"`).
3. Add CGPA, skills, and exposure timeline entries in `src/data/progressionData.ts`.
4. Create `src/episodes/semester-06/Semester06Episode.tsx` and wire it in `src/components/player/SceneRenderer.tsx`.

---

## 9. How to Replace or Add Audio (Voiceover, Music, SFX)

The player uses a 4-channel Web Audio synthesis engine (`src/hooks/useAudioEngine.ts`) so sound works out-of-the-box after pressing **Play** without copyrighted external tracks.

To attach real recorded voiceover audio:
1. Place `.mp3` or `.wav` clips in `public/audio/voiceover/`.
2. Map each scene ID in `VOICEOVER_FILES` inside `src/hooks/useAudioEngine.ts`:

```ts
export const VOICEOVER_FILES: Record<string, string | null> = {
  "prequel-dreams-doodles": "/audio/voiceover/prequel-dreams.mp3",
  ...
};
```
