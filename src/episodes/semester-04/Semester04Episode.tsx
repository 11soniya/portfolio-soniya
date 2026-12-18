"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  Coffee,
  Cpu,
  Eye,
  Footprints,
  Laptop,
  Lightbulb,
  Sparkles,
  Trophy,
} from "lucide-react";
import { SceneDefinition } from "@/data/types";
import { PROJECTS_DATA } from "@/data/projectsData";
import { useAudioEngine } from "@/hooks/useAudioEngine";
import { ProjectDemoMockup } from "@/components/projects/ProjectDemoMockup";
import { ProgressionDashboard } from "@/components/progression/ProgressionDashboard";
import { MediaSlot } from "@/components/player/MediaSlot";

interface EpisodeSceneProps {
  scene: SceneDefinition;
  isPlaying: boolean;
}

const OBSERVATION_SPOTS = [
  {
    id: "cafe",
    label: "Sitting in a Cafe",
    icon: Coffee,
    thought: "WAIT... WHAT IF I BUILD THIS?",
  },
  {
    id: "object",
    label: "Looking at an Object",
    icon: Eye,
    thought: "LET'S BUILD THIS.",
  },
  {
    id: "walk",
    label: "Walking Through Campus",
    icon: Footprints,
    thought: "CAN I AUTOMATE THIS?",
  },
  {
    id: "process",
    label: "Observing a Process",
    icon: Lightbulb,
    thought: "WHAT IF AI COULD HELP?",
  },
  {
    id: "desk",
    label: "At the Computer",
    icon: Laptop,
    thought: "SHIPPING THE FIRST PROTOTYPE.",
  },
];

export function Semester04Episode({ scene, isPlaying }: EpisodeSceneProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activeSpotIdx, setActiveSpotIdx] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const { playSfx } = useAudioEngine();

  const ideaProject =
    PROJECTS_DATA.find((p) => p.id === "sem4-idea-spark") ?? PROJECTS_DATA[1];
  const freelanceProject =
    PROJECTS_DATA.find((p) => p.id === "sem4-freelance-build") ??
    PROJECTS_DATA[2];

  const currentThought = OBSERVATION_SPOTS[activeSpotIdx].thought;

  // Typewriter effect for thought bubble
  useEffect(() => {
    if (scene.id !== "sem4-observations") return;
    let count = 0;
    const interval = setInterval(() => {
      count += 1;
      setTypedChars(count);
      if (count >= currentThought.length) {
        clearInterval(interval);
      }
    }, 42);
    return () => clearInterval(interval);
  }, [scene.id, currentThought]);

  // Cycle spots gently during playback
  useEffect(() => {
    if (scene.id !== "sem4-observations" || !isPlaying) return;
    const cycle = setInterval(() => {
      setTypedChars(0);
      setActiveSpotIdx((prev) => (prev + 1) % OBSERVATION_SPOTS.length);
      playSfx("typewriter-tick");
    }, 2400);
    return () => clearInterval(cycle);
  }, [scene.id, isPlaying, playSfx]);

  useEffect(() => {
    if (!stageRef.current) return;
    const ctx = gsap.context(() => {
      if (scene.id === "sem4-ai-accelerator") {
        gsap.fromTo(
          ".ai-pillar",
          { y: 26, opacity: 0, scale: 0.92 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.14,
            duration: 0.6,
            ease: "power3.out",
          }
        );
      }
    }, stageRef);
    return () => ctx.revert();
  }, [scene.id]);

  // SCENE 1: OBSERVATIONS & FLOATING THOUGHT BUBBLES
  if (scene.id === "sem4-observations") {
    const activeSpot = OBSERVATION_SPOTS[activeSpotIdx];
    const ActiveIcon = activeSpot.icon;

    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#080808] px-6 py-20"
      >
        <MediaSlot
          mediaKey="sem4-environments"
          className="absolute inset-0 opacity-45"
          fallback={<div className="h-full w-full bg-[#120b18]" />}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/75" />

        <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
          <p className="font-mono text-xs tracking-[0.28em] text-amber-300">
            SEMESTER 04 • THE IDEA MACHINE
          </p>

          {/* Animated Typewriter Thought Bubble */}
          <div className="mt-5 min-h-[84px] rounded-2xl border border-amber-300/40 bg-black/70 px-6 py-4 shadow-[0_0_40px_rgba(251,191,36,0.18)] backdrop-blur-md">
            <p className="font-hand text-2xl text-amber-300 sm:text-4xl">
              {currentThought.slice(0, typedChars)}
              <span className="animate-pulse text-white">|</span>
            </p>
          </div>

          {/* Character & Active Environment */}
          <div className="mt-7 flex items-center gap-4 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E50914]/20 text-[#E50914]">
              <ActiveIcon className="h-6 w-6" />
            </div>
            <div className="text-left">
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#A0A0A0]">
                CURRENT OBSERVATION ENVIRONMENT
              </p>
              <p className="font-display text-2xl tracking-wider text-white">
                {activeSpot.label}
              </p>
            </div>
          </div>

          {/* Interactive Spot Selector */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {OBSERVATION_SPOTS.map((spot, idx) => {
              const Icon = spot.icon;
              return (
                <button
                  key={spot.id}
                  onClick={() => {
                    setTypedChars(0);
                    setActiveSpotIdx(idx);
                    playSfx("doodle-pop");
                  }}
                  className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs transition ${
                    idx === activeSpotIdx
                      ? "border-amber-300 bg-amber-300/20 text-white"
                      : "border-white/15 bg-white/5 text-[#A0A0A0] hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{spot.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // SCENE 2: AI AS DEVELOPMENT ACCELERATOR
  if (scene.id === "sem4-ai-accelerator") {
    const pillars = [
      { title: "PROMPTING", desc: "Framing crisp system requirements" },
      { title: "CODE GENERATION", desc: "Scaffolding boilerplate rapidly" },
      { title: "DEBUGGING", desc: "Isolating edge cases & logs" },
      { title: "PROTOTYPING", desc: "Turning sketches into live UIs" },
      { title: "EXPERIMENTATION", desc: "Testing ideas without friction" },
      { title: "ITERATION", desc: "Human engineering judgment in lead" },
    ];

    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#080808] px-6 py-20"
      >
        <MediaSlot
          mediaKey="sem4-environments"
          className="absolute inset-0 opacity-25 saturate-50"
          fallback={<div className="h-full w-full bg-[#0b131c]" />}
        />
        <div className="pointer-events-none absolute inset-0 bg-black/60" />

        <div className="relative z-10 flex w-full max-w-5xl flex-col items-center">
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-[0.28em] text-teal-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>ACCELERATOR, NOT REPLACEMENT</span>
          </div>
          <h2 className="text-center font-display text-5xl tracking-wider text-white sm:text-7xl">
            AI-ACCELERATED ENGINEERING
          </h2>
          <p className="mt-2 max-w-2xl text-center text-xs text-white/75 sm:text-sm">
            Handwritten observations turned into real software faster — with
            Soniya driving architecture, tradeoffs, debugging, and delivery.
          </p>

          <div className="mt-10 grid w-full gap-6 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.title} className="ai-pillar border-l-2 border-teal-400/70 pl-4">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-teal-300" />
                  <h3 className="font-display text-2xl tracking-wide text-white">
                    {p.title}
                  </h3>
                </div>
                <p className="mt-1 text-xs text-white/70">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // SCENE 3 & 4: TWO PROJECTS SPLIT-SCREEN (Observation App + Freelance Build)
  if (
    scene.id === "sem4-project-one" ||
    scene.id === "sem4-project-freelance"
  ) {
    const isFreelance = scene.id === "sem4-project-freelance";
    const proj = isFreelance ? freelanceProject : ideaProject;

    return (
      <div
        ref={stageRef}
        className="flex h-full w-full items-center justify-center overflow-y-auto bg-[#09090d] px-5 py-20 sm:px-8"
      >
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ProjectDemoMockup demoType={proj.demoType} />
          </div>

          <div className="space-y-4 rounded-xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[10px] tracking-[0.26em] text-amber-300">
                  {isFreelance
                    ? "PROJECT 02 • FREELANCE BUILD & COMPETITIONS"
                    : "PROJECT 01 • OBSERVATION TO SOFTWARE"}
                </p>
                <h2 className="font-display text-4xl tracking-wider text-white sm:text-5xl">
                  {proj.title}
                </h2>
              </div>
              <span className="rounded border border-amber-400/35 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] text-amber-300">
                Editable Fields
              </span>
            </div>

            <div className="grid gap-3 text-xs sm:grid-cols-2">
              <div className="rounded border border-white/10 bg-black/40 p-3">
                <p className="font-mono text-[10px] text-[#E50914]">PROBLEM</p>
                <p className="mt-1 text-white/85">{proj.problemStatement}</p>
              </div>
              <div className="rounded border border-white/10 bg-black/40 p-3">
                <p className="font-mono text-[10px] text-emerald-400">
                  SOLUTION
                </p>
                <p className="mt-1 text-white/85">{proj.solution}</p>
              </div>
            </div>

            <div className="rounded border border-white/10 bg-black/40 p-3 text-xs">
              <p className="font-mono text-[10px] text-sky-300">
                ARCHITECTURE (EDITABLE)
              </p>
              <ul className="mt-1 space-y-1 text-white/80">
                {proj.architecture.map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {proj.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>

            {isFreelance && (
              <div className="flex items-center gap-2 rounded border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-xs text-amber-200">
                <Trophy className="h-4 w-4 shrink-0" />
                <span>
                  Competition Highlights Slot (Editable): Add Semester 4
                  competition details in src/data/projectsData.ts
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // SCENE 5: PROGRESSION UPDATE
  return (
    <div
      ref={stageRef}
      className="flex h-full w-full flex-col justify-center overflow-y-auto bg-[#080808] px-5 py-20 sm:px-10"
    >
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="text-center">
          <p className="font-display text-4xl tracking-[0.14em] text-white sm:text-6xl">
            SEMESTER 04 COMPLETE
          </p>
          <p className="mt-1 font-mono text-xs tracking-[0.28em] text-[#E50914]">
            NEXT EPISODE — SEMESTER 05: STILL BUILDING
          </p>
        </div>
        <ProgressionDashboard upToEpisode="semester-04" dramatic />
      </div>
    </div>
  );
}
