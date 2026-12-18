"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Cpu, Trophy, Wrench, XCircle } from "lucide-react";
import { SceneDefinition } from "@/data/types";
import { CGPA_HISTORY } from "@/data/progressionData";
import { useAudioEngine } from "@/hooks/useAudioEngine";
import { MediaSlot } from "@/components/player/MediaSlot";
import { HandwrittenDoodle } from "@/components/player/HandwrittenDoodle";
import { ProgressionDashboard } from "@/components/progression/ProgressionDashboard";

interface EpisodeSceneProps {
  scene: SceneDefinition;
  isPlaying: boolean;
}

export function Semester02Episode({ scene, isPlaying }: EpisodeSceneProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { playSfx } = useAudioEngine();
  const [flashbackPhase, setFlashbackPhase] = useState<
    "digits" | "rewind" | "punchline"
  >("digits");

  const sem2Cgpa =
    CGPA_HISTORY.find((c) => c.semesterId === "semester-02")?.cgpa ?? 8.58;

  useEffect(() => {
    if (!stageRef.current) return;

    const ctx = gsap.context(() => {
      if (scene.id === "sem2-innovation-studio") {
        gsap.fromTo(
          ".studio-hero",
          { scale: 1.12, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.0, ease: "expo.out" }
        );
        gsap.fromTo(
          ".circuit-trace",
          { strokeDashoffset: 400 },
          { strokeDashoffset: 0, duration: 1.8, ease: "power2.out" }
        );
      }

      if (scene.id === "sem2-comp-ropar" || scene.id === "sem2-comp-intra") {
        gsap.fromTo(
          ".bot-runner",
          { x: -160, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.9, ease: "power3.out" }
        );
        gsap.fromTo(
          ".loss-stamp",
          { scale: 2.2, opacity: 0, rotate: -12 },
          {
            scale: 1,
            opacity: 1,
            rotate: -4,
            duration: 0.45,
            delay: 1.6,
            ease: "expo.in",
            onStart: () => playSfx("impact-thud"),
          }
        );
      }

      if (scene.id === "sem2-comp-nit") {
        gsap.fromTo(
          ".podium-card",
          { scale: 0.82, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.4,
            ease: "power3.out",
            onComplete: () => playSfx("success-chime"),
          }
        );
      }

      if (scene.id === "sem2-mindset") {
        gsap.fromTo(
          ".mindset-chip",
          { y: 30, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.14,
            duration: 0.6,
            ease: "back.out(1.4)",
          }
        );
      }

      if (scene.id === "sem2-cgpa-flashback") {
        setFlashbackPhase("digits");
        gsap.fromTo(
          ".cgpa-digit",
          {
            y: () => (Math.random() > 0.5 ? -90 : 90),
            x: () => (Math.random() - 0.5) * 140,
            opacity: 0,
            scale: 1.6,
          },
          {
            y: 0,
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            stagger: 0.15,
            ease: "expo.out",
          }
        );
        gsap.to(".cgpa-camera-push", {
          scale: 1.08,
          duration: 3.4,
          ease: "power1.inOut",
        });

        const t1 = setTimeout(() => {
          playSfx("rewind-zip");
          setFlashbackPhase("rewind");
        }, 4200);

        const t2 = setTimeout(() => {
          playSfx("comedic-boing");
          setFlashbackPhase("punchline");
        }, 9800);

        return () => {
          clearTimeout(t1);
          clearTimeout(t2);
        };
      }
    }, stageRef);

    return () => ctx.revert();
  }, [scene.id, isPlaying, playSfx]);

  // SCENE 1: INNOVATION STUDIO
  if (scene.id === "sem2-innovation-studio") {
    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#070b12] px-6"
      >
        <MediaSlot
          mediaKey="sem2-innovation-studio"
          className="absolute inset-0 opacity-45"
          fallback={
            <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0b1726] via-[#090d16] to-[#080808]">
              {/* Mechanical & Circuit SVG Sketch */}
              <svg viewBox="0 0 900 500" className="h-full w-full opacity-45">
                <path
                  className="circuit-trace"
                  d="M60,120 H260 L310,170 H540 L590,110 H830"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2.5"
                  strokeDasharray="400"
                />
                <path
                  className="circuit-trace"
                  d="M90,380 H320 L370,330 H620 L690,380 H860"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                  strokeDasharray="400"
                />
                <circle
                  cx="450"
                  cy="250"
                  r="120"
                  fill="none"
                  stroke="#E50914"
                  strokeWidth="1.5"
                  strokeDasharray="8 6"
                />
              </svg>
            </div>
          }
        />

        <div className="studio-hero relative z-10 max-w-4xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-500/10 px-4 py-1 font-mono text-xs tracking-[0.26em] text-sky-300">
            <Cpu className="h-3.5 w-3.5" />
            <span>ROBOTICS CLUB JOINED</span>
          </div>
          <h1 className="font-display text-6xl tracking-[0.12em] text-white sm:text-8xl">
            INNOVATION STUDIO
          </h1>
          <p className="mt-3 font-hand text-2xl text-amber-300 sm:text-3xl">
            circuit boards, chassis, late-night debugging &amp; real hardware
          </p>
        </div>
      </div>
    );
  }

  // SCENE 2 & 3: IIT ROPAR & INTRA-COLLEGE COMPETITIONS
  if (scene.id === "sem2-comp-ropar" || scene.id === "sem2-comp-intra") {
    const isRopar = scene.id === "sem2-comp-ropar";
    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0b090a] px-6"
      >
        <MediaSlot
          mediaKey={isRopar ? "sem2-iit-ropar" : "sem2-intra-college"}
          className="absolute inset-0 opacity-35"
          fallback={
            <div className="h-full w-full bg-gradient-to-br from-[#1b0c0e] via-[#0c0c10] to-[#080808]" />
          }
        />

        <div className="relative z-10 flex max-w-3xl flex-col items-center text-center">
          <span className="font-mono text-xs tracking-[0.28em] text-[#E50914]">
            {isRopar ? "COMPETITION 01" : "COMPETITION 02"}
          </span>
          <h2 className="mt-2 font-display text-5xl tracking-[0.1em] text-white sm:text-7xl">
            {isRopar ? "IIT ROPAR" : "INTRA-COLLEGE ARENA"}
          </h2>

          {/* Animated Robot Silhouette */}
          <div className="bot-runner mt-6 flex items-center gap-4 rounded-xl border border-white/15 bg-black/60 px-6 py-4 backdrop-blur-md">
            <Wrench className="h-8 w-8 text-amber-400" />
            <div className="text-left">
              <p className="font-mono text-xs text-white">
                {isRopar ? "Bot Run #1 — First Live Arena" : "Bot Run #2 — Faster Iteration"}
              </p>
              <p className="text-xs text-[#A0A0A0]">
                {isRopar
                  ? "Nerves, sensors, and steep real-world learning curve."
                  : "Tweaked hardware and faster pacing."}
              </p>
            </div>
          </div>

          <div className="loss-stamp mt-8 inline-flex items-center gap-2 rounded border-2 border-[#E50914] bg-[#E50914]/20 px-6 py-2.5">
            <XCircle className="h-5 w-5 text-[#E50914]" />
            <span className="font-display text-3xl tracking-[0.18em] text-[#E50914]">
              RESULT: LOST
            </span>
          </div>
        </div>
      </div>
    );
  }

  // SCENE 4: NIT KURUKSHETRA — FIRST RUNNER-UP
  if (scene.id === "sem2-comp-nit") {
    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0a0905] px-6"
      >
        <MediaSlot
          mediaKey="sem2-nit-kurukshetra"
          className="absolute inset-0 opacity-40"
          fallback={
            <div className="h-full w-full bg-gradient-to-br from-amber-950/50 via-[#0d0d10] to-[#080808]" />
          }
        />

        <div className="podium-card relative z-10 flex max-w-3xl flex-col items-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-400/20 shadow-[0_0_50px_rgba(251,191,36,0.4)]">
            <Trophy className="h-8 w-8 text-amber-300" />
          </div>
          <p className="font-mono text-xs tracking-[0.3em] text-amber-300">
            COMPETITION 03 • NIT KURUKSHETRA
          </p>
          <h2 className="mt-2 font-display text-6xl tracking-[0.12em] text-white sm:text-8xl">
            FIRST RUNNER-UP
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
            &ldquo;Two attempts. Two losses. But I wasn&apos;t done. For the
            first time, something clicked. Maybe I could actually do this.&rdquo;
          </p>
        </div>
      </div>
    );
  }

  // SCENE 5: PRACTICAL MINDSET SHIFT
  if (scene.id === "sem2-mindset") {
    const traits = [
      "PRACTICAL THINKING",
      "EXPERIMENTATION",
      "OPTIMISM",
      "TEAMWORK",
      "LEARNING THROUGH FAILURE",
      "PRACTICAL APPLICATION",
    ];
    return (
      <div
        ref={stageRef}
        className="flex h-full w-full flex-col items-center justify-center bg-[#080808] px-6"
      >
        <p className="mb-2 font-mono text-xs tracking-[0.3em] text-[#E50914]">
          THE SHIFT
        </p>
        <h2 className="mb-8 text-center font-display text-4xl tracking-wider text-white sm:text-6xl">
          SOMETHING CLICKED
        </h2>
        <div className="flex max-w-4xl flex-wrap justify-center gap-4">
          {traits.map((t) => (
            <div
              key={t}
              className="mindset-chip glass-panel-3d rounded-lg px-5 py-3 font-display text-xl tracking-wider text-white sm:text-2xl"
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // SCENE 6: CGPA FLASHBACK SEQUENCE (END OF SEMESTER 2)
  if (scene.id === "sem2-cgpa-flashback") {
    const cgpaChars = sem2Cgpa.toFixed(2).split("");
    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#080808] px-6"
      >
        {flashbackPhase === "digits" && (
          <div className="cgpa-camera-push flex flex-col items-center text-center">
            <p className="font-mono text-xs tracking-[0.28em] text-[#E50914]">
              SEMESTER 02 CGPA REVEAL (EDITABLE PLACEHOLDER)
            </p>
            <div className="mt-4 flex items-center gap-1">
              {cgpaChars.map((ch, idx) => (
                <span
                  key={idx}
                  className="cgpa-digit font-display text-8xl leading-none text-white sm:text-[9rem]"
                >
                  {ch}
                </span>
              ))}
            </div>
            <div className="mt-4">
              <HandwrittenDoodle
                text="WAIT... HOW DID THAT HAPPEN?"
                kind="circle"
                color="#FBBF24"
                delay={1.4}
                rotateDeg={-3}
              />
            </div>
          </div>
        )}

        {flashbackPhase === "rewind" && (
          <div className="relative flex h-full w-full flex-col items-center justify-center text-center">
            <MediaSlot
              mediaKey="sem1-classroom"
              className="absolute inset-0 opacity-25 grayscale contrast-125"
              fallback={<div className="h-full w-full bg-black" />}
            />
            <div className="relative z-10 flex w-full max-w-5xl flex-col items-center px-4">
              <div className="mb-6 inline-flex items-center gap-2 bg-[#E50914] px-4 py-1 font-mono text-xs font-bold tracking-widest text-white">
                ◀◀ REWINDING TO SEMESTER 1
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6 font-display text-3xl tracking-wider text-white/60 sm:text-5xl">
                <span>09:00 AM</span>
                <span>→</span>
                <span>12:00 PM</span>
                <span>→</span>
                <span>03:00 PM</span>
                <span>→</span>
                <span>05:00 PM</span>
              </div>

              <div className="my-6 font-mono text-xs tracking-[0.3em] text-amber-300">
                ⚡ RAPID CUT → ONE NIGHT BEFORE EXAM
              </div>

              <div className="flex flex-wrap items-baseline justify-center gap-8">
                <span className="font-display text-5xl text-amber-300 sm:text-7xl">
                  12:00 AM
                </span>
                <span className="font-display text-4xl text-white sm:text-6xl">
                  BOOKS OPEN
                </span>
                <span className="font-hand text-3xl text-sky-300 sm:text-4xl">
                  last-minute revision mode
                </span>
              </div>
            </div>
          </div>
        )}

        {flashbackPhase === "punchline" && (
          <div className="flex max-w-3xl flex-col items-center text-center">
            <p className="text-base leading-relaxed text-white/90 sm:text-xl">
              &ldquo;Semester 1 taught me something interesting. Whether I
              studied every day or negotiated with the entire syllabus one night
              before the exam... apparently, the results weren&apos;t that
              different.&rdquo;
            </p>
            <h2 className="mt-6 font-display text-4xl tracking-[0.1em] text-[#E50914] sm:text-6xl">
              MAYBE I HAD CRACKED THE ACADEMIC CODE A LITTLE TOO EARLY.
            </h2>
            <p className="mt-4 font-mono text-xs tracking-[0.25em] text-[#A0A0A0]">
              BACK TO SEMESTER 02 CGPA: {sem2Cgpa.toFixed(2)}
            </p>
          </div>
        )}
      </div>
    );
  }

  // SCENE 7: PROGRESSION UPDATE
  return (
    <div
      ref={stageRef}
      className="flex h-full w-full flex-col justify-center overflow-y-auto bg-[#080808] px-5 py-20 sm:px-10"
    >
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="text-center">
          <p className="font-display text-4xl tracking-[0.14em] text-white sm:text-6xl">
            SEMESTER 02 COMPLETE
          </p>
          <p className="mt-1 font-mono text-xs tracking-[0.28em] text-[#E50914]">
            NEXT EPISODE — SEMESTER 03: THE FIRST REAL BUILD
          </p>
        </div>
        <ProgressionDashboard upToEpisode="semester-02" dramatic />
      </div>
    </div>
  );
}
