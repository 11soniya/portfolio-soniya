"use client";

import React from "react";
import { Radio } from "lucide-react";
import { SceneDefinition } from "@/data/types";
import { ProjectDemoMockup } from "@/components/projects/ProjectDemoMockup";
import { ProgressionDashboard } from "@/components/progression/ProgressionDashboard";
import { MediaSlot } from "@/components/player/MediaSlot";

interface EpisodeSceneProps {
  scene: SceneDefinition;
  isPlaying: boolean;
}

export function Semester05Episode({ scene }: EpisodeSceneProps) {
  if (scene.id === "sem5-in-progress") {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#080808] px-6 text-center">
        <MediaSlot
          mediaKey="project-sem5-demo"
          className="absolute inset-0 opacity-45"
          fallback={<div className="h-full w-full bg-[#080808]" />}
        />
        <div className="pointer-events-none absolute inset-0 bg-black/60" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs tracking-[0.28em] text-[#E50914]">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            <span>● REC • CURRENTLY FILMING</span>
          </div>
          <h1 className="font-display text-5xl tracking-[0.12em] text-white sm:text-8xl">
            SEMESTER 05 — IN PROGRESS.
          </h1>
          <p className="mt-4 max-w-xl text-sm text-white/80 sm:text-base">
            Another freelance engagement, a new problem-solving build, and
            technical curiosity still unfolding in real time.
          </p>
        </div>
      </div>
    );
  }

  if (scene.id === "sem5-current-builds") {
    return (
      <div className="flex h-full w-full items-center justify-center overflow-y-auto bg-[#08090c] px-5 py-20 sm:px-8">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ProjectDemoMockup demoType="ongoing-lab" />
          </div>

          <div className="space-y-4 rounded-xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-6">
            <p className="font-mono text-[10px] tracking-[0.26em] text-[#E50914]">
              LIVE PLACEHOLDERS • READY FOR REAL BUILDS
            </p>
            <h2 className="font-display text-4xl tracking-wider text-white">
              ACTIVE WORK &amp; INTERESTS
            </h2>
            <div className="space-y-3 text-xs">
              <div className="rounded border border-white/10 bg-black/45 p-3.5">
                <p className="font-mono text-[10px] text-amber-300">
                  FREELANCE PROJECT (EDITABLE)
                </p>
                <p className="mt-1 text-white/85">
                  Slot reserved for Soniya&apos;s ongoing Semester 5 freelance
                  project details and media recording.
                </p>
              </div>
              <div className="rounded border border-white/10 bg-black/45 p-3.5">
                <p className="font-mono text-[10px] text-sky-300">
                  PROBLEM-SOLVING BUILD (EDITABLE)
                </p>
                <p className="mt-1 text-white/85">
                  Slot reserved for active Semester 5 engineering project, stack,
                  and live deployment link.
                </p>
              </div>
              <div className="rounded border border-white/10 bg-black/45 p-3.5">
                <p className="font-mono text-[10px] text-emerald-400">
                  NEW TECHNOLOGIES &amp; INTERESTS (EDITABLE)
                </p>
                <p className="mt-1 text-white/85">
                  Configurable in src/data/progressionData.ts and
                  src/data/projectsData.ts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SCENE 3: MORE TO COME + PROGRESSION
  return (
    <div className="flex h-full w-full flex-col justify-center overflow-y-auto bg-[#080808] px-5 py-20 sm:px-10">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="text-center">
          <p className="font-display text-5xl tracking-[0.16em] text-[#E50914] sm:text-7xl">
            MORE TO COME.
          </p>
          <p className="mt-1 font-mono text-xs tracking-[0.28em] text-[#A0A0A0]">
            NEXT EPISODE — SERIES FINALE
          </p>
        </div>
        <ProgressionDashboard upToEpisode="semester-05" dramatic />
      </div>
    </div>
  );
}
