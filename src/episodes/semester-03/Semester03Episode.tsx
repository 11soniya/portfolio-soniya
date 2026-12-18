"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { SceneDefinition } from "@/data/types";
import { PROJECTS_DATA } from "@/data/projectsData";
import { useAudioEngine } from "@/hooks/useAudioEngine";
import { MediaSlot } from "@/components/player/MediaSlot";
import { ProjectDemoMockup } from "@/components/projects/ProjectDemoMockup";
import { ProgressionDashboard } from "@/components/progression/ProgressionDashboard";

interface EpisodeSceneProps {
  scene: SceneDefinition;
  isPlaying: boolean;
}

export function Semester03Episode({ scene, isPlaying }: EpisodeSceneProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { playSfx } = useAudioEngine();

  const sahyak = PROJECTS_DATA.find((p) => p.id === "sahyak") ?? PROJECTS_DATA[0];

  useEffect(() => {
    if (!stageRef.current) return;

    const ctx = gsap.context(() => {
      if (scene.id === "sem3-dsa-danger") {
        playSfx("glitch-zap");
        gsap.fromTo(
          ".dsa-warn",
          { scale: 1.4, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.45, duration: 0.5, ease: "expo.out" }
        );
        gsap.to(".dsa-vibrate", {
          x: 3,
          y: -2,
          duration: 0.05,
          repeat: 18,
          yoyo: true,
        });
      }

      if (scene.id === "sem3-result") {
        gsap.fromTo(
          ".res-line",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, stagger: 0.55, duration: 0.55, ease: "power3.out" }
        );
        gsap.fromTo(
          ".sem3-skill-word",
          { opacity: 0, scale: 0.85, y: 18 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            stagger: 0.14,
            delay: 2.2,
            duration: 0.5,
            ease: "back.out(1.6)",
          }
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [scene.id, isPlaying, playSfx]);

  // SCENE 1: DSA DANGER
  if (scene.id === "sem3-dsa-danger") {
    return (
      <div
        ref={stageRef}
        className="flex h-full w-full flex-col items-center justify-center bg-[#090405] px-6 text-center"
      >
        <p className="mb-3 font-mono text-xs tracking-[0.35em] text-[#E50914]">
          ⚠ SEMESTER 03 ACADEMIC ALERT
        </p>
        <div className="dsa-vibrate space-y-2">
          <h1
            className="dsa-warn glitch-layer font-display text-6xl tracking-[0.1em] text-white sm:text-8xl md:text-9xl"
            data-text="DATA STRUCTURES"
          >
            DATA STRUCTURES
          </h1>
          <h2
            className="dsa-warn glitch-layer font-display text-5xl tracking-[0.12em] text-[#E50914] sm:text-7xl md:text-8xl"
            data-text="AND ALGORITHMS."
          >
            AND ALGORITHMS.
          </h2>
        </div>
      </div>
    );
  }

  // SCENE 2: RISHIIHOOD HACKATHON CONTEXT (Sensitive presentation)
  if (scene.id === "sem3-hackathon-context") {
    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0a0a0c] px-6"
      >
        <MediaSlot
          mediaKey="sem3-hackathon"
          className="absolute inset-0 opacity-30"
          fallback={
            <div className="h-full w-full bg-gradient-to-b from-[#161218] via-[#0a0a0d] to-[#080808]" />
          }
        />

        <div className="relative z-10 max-w-3xl space-y-5 text-center">
          <span className="inline-block rounded border border-white/20 bg-black/60 px-3 py-1 font-mono text-[11px] tracking-[0.25em] text-white/80">
            RISHIIHOOD UNIVERSITY HACKATHON
          </span>
          <h2 className="font-display text-4xl tracking-wider text-white sm:text-6xl">
            BUILDING FOR SOMETHING THAT MATTERED
          </h2>
          <p className="text-sm leading-relaxed text-white/85 sm:text-base">
            During that period, disturbing news of violence against women
            across India weighed heavily on everyone. Instead of picking a
            trivial prompt, we chose to address women&apos;s safety with real
            engineering urgency.
          </p>
        </div>
      </div>
    );
  }

  // SCENE 3: SAHYAK SPLIT-SCREEN PRESENTATION
  if (scene.id === "sem3-sahyak-split") {
    return (
      <div
        ref={stageRef}
        className="flex h-full w-full items-center justify-center overflow-y-auto bg-[#08080a] px-5 py-20 sm:px-8"
      >
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-12">
          {/* LEFT: Animated Smartphone Mockup / Simulated Application */}
          <div className="flex flex-col items-center lg:col-span-5">
            <ProjectDemoMockup demoType="sahyak" />
          </div>

          {/* RIGHT: Editable Problem, Solution, Architecture, Stack, Contribution */}
          <div className="space-y-4 rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[10px] tracking-[0.26em] text-[#E50914]">
                  FIRST FULL-STACK APPLICATION
                </p>
                <h2 className="font-display text-4xl tracking-wider text-white sm:text-5xl">
                  {sahyak.title} — WOMEN&apos;S SAFETY
                </h2>
              </div>
              <span className="rounded border border-amber-400/35 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] text-amber-300">
                Editable Placeholders
              </span>
            </div>

            <div className="grid gap-3 text-xs sm:grid-cols-2">
              <div className="rounded border border-white/10 bg-black/40 p-3">
                <p className="font-mono text-[10px] text-[#E50914]">
                  PROBLEM STATEMENT
                </p>
                <p className="mt-1 leading-relaxed text-white/85">
                  {sahyak.problemStatement}
                </p>
              </div>
              <div className="rounded border border-white/10 bg-black/40 p-3">
                <p className="font-mono text-[10px] text-emerald-400">
                  PROPOSED SOLUTION
                </p>
                <p className="mt-1 leading-relaxed text-white/85">
                  {sahyak.solution}
                </p>
              </div>
            </div>

            <div className="rounded border border-white/10 bg-black/40 p-3 text-xs">
              <p className="font-mono text-[10px] text-sky-300">
                ARCHITECTURE &amp; DATABASE FLOW (EDITABLE)
              </p>
              <ul className="mt-1.5 space-y-1 text-white/80">
                {sahyak.architecture.map((step) => (
                  <li key={step}>• {step}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {sahyak.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>

            <p className="text-xs text-[#A0A0A0]">
              <strong className="text-white">Soniya&apos;s Contribution:</strong>{" "}
              {sahyak.contribution}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // SCENE 4: HACKATHON RESULT + SKILL WORDS
  if (scene.id === "sem3-result") {
    const words = [
      "CRITICAL THINKING",
      "PROBLEM SOLVING",
      "TEAM COLLABORATION",
      "FULL-STACK DEVELOPMENT",
      "PRACTICAL IMPLEMENTATION",
      "WORKING UNDER PRESSURE",
    ];

    return (
      <div
        ref={stageRef}
        className="flex h-full w-full flex-col items-center justify-center bg-[#080808] px-6 text-center"
      >
        <div className="space-y-1.5">
          <p className="res-line font-display text-4xl tracking-wider text-white sm:text-6xl">
            WE REACHED THE FINALS.
          </p>
          <p className="res-line font-display text-3xl tracking-wider text-[#A0A0A0] sm:text-5xl">
            BUT DIDN&apos;T WIN.
          </p>
          <p className="res-line pt-3 font-kinetic text-xl font-bold text-white/90 sm:text-2xl">
            DID I REALLY LOSE? WAS IT A SETBACK?{" "}
            <span className="text-[#E50914]">NO.</span>
          </p>
        </div>

        <div className="mt-8 flex max-w-4xl flex-wrap justify-center gap-3">
          {words.map((w) => (
            <span
              key={w}
              className="sem3-skill-word glass-panel-3d rounded-md px-4 py-2 font-display text-lg tracking-wider text-white sm:text-2xl"
            >
              {w}
            </span>
          ))}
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
            SEMESTER 03 COMPLETE
          </p>
          <p className="mt-1 font-mono text-xs tracking-[0.28em] text-[#E50914]">
            NEXT EPISODE — SEMESTER 04: THE IDEA MACHINE
          </p>
        </div>
        <ProgressionDashboard upToEpisode="semester-03" dramatic />
      </div>
    </div>
  );
}
