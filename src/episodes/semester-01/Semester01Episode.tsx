"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { SceneDefinition } from "@/data/types";
import { SKILLS_DATA } from "@/data/progressionData";
import { useAudioEngine } from "@/hooks/useAudioEngine";
import { MediaSlot } from "@/components/player/MediaSlot";
import { ProgressionDashboard } from "@/components/progression/ProgressionDashboard";

interface EpisodeSceneProps {
  scene: SceneDefinition;
  isPlaying: boolean;
}

export function Semester01Episode({ scene, isPlaying }: EpisodeSceneProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { playSfx } = useAudioEngine();

  const sem1Skills = SKILLS_DATA.filter(
    (s) => s.introducedIn === "semester-01"
  );

  useEffect(() => {
    if (!stageRef.current) return;

    const ctx = gsap.context(() => {
      if (scene.id === "sem1-title") {
        gsap.fromTo(
          ".s1-title-card",
          { scale: 1.25, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.0, ease: "expo.out" }
        );
      }

      if (scene.id === "sem1-nervous") {
        gsap.fromTo(
          ".nervous-pulse",
          { scale: 0.94, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.7, ease: "power2.out" }
        );
      }

      if (scene.id === "sem1-seniors") {
        gsap.fromTo(
          ".backlog-warning",
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.3, duration: 0.65, ease: "power3.out" }
        );
      }

      if (scene.id === "sem1-montage") {
        gsap.fromTo(
          ".clock-slot",
          { opacity: 0, y: 24, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.35,
            duration: 0.6,
            ease: "power3.out",
          }
        );
      }

      if (scene.id === "sem1-skill-reveal") {
        gsap.fromTo(
          ".sem1-glass-panel",
          {
            opacity: 0,
            x: (i) => (i % 2 === 0 ? -120 : 120),
            y: -40,
            rotateX: 35,
            rotateY: (i) => (i % 2 === 0 ? -25 : 25),
            rotateZ: (i) => (i % 2 === 0 ? -8 : 8),
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotateX: 4,
            rotateY: (i) => (i % 2 === 0 ? -8 : 8),
            rotateZ: (i) => (i % 2 === 0 ? -2 : 2),
            duration: 0.95,
            stagger: 0.2,
            ease: "power3.out",
          }
        );
      }

      if (scene.id === "sem1-exposure-reveal") {
        const q = stageRef.current?.querySelector(".exp-question");
        const ans = stageRef.current?.querySelector(".exp-answer");
        if (q && ans) {
          gsap.set(ans, { opacity: 0, scale: 2.2 });
          const tl = gsap.timeline();
          tl.fromTo(
            q,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
          ).to(ans, {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            delay: 1.8,
            ease: "expo.in",
            onStart: () => playSfx("impact-thud"),
          });
          // Screen shake on impact
          tl.to(stageRef.current, {
            x: -8,
            duration: 0.05,
            repeat: 5,
            yoyo: true,
          }).set(stageRef.current, { x: 0 });
        }
      }
    }, stageRef);

    return () => ctx.revert();
  }, [scene.id, isPlaying, playSfx]);

  if (scene.id === "sem1-title") {
    return (
      <div
        ref={stageRef}
        className="flex h-full w-full flex-col items-center justify-center bg-[#080808] px-6 text-center"
      >
        <div className="s1-title-card">
          <p className="font-mono text-xs tracking-[0.35em] text-[#E50914]">
            EPISODE 01
          </p>
          <h1 className="mt-2 font-display text-6xl tracking-[0.12em] text-white sm:text-8xl">
            SEMESTER 01
          </h1>
          <p className="mt-2 font-display text-3xl tracking-[0.2em] text-[#A0A0A0] sm:text-4xl">
            THE CLASSROOM ERA
          </p>
        </div>
      </div>
    );
  }

  if (scene.id === "sem1-nervous") {
    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center bg-[#0a0b0f] px-6"
      >
        <MediaSlot
          mediaKey="sem1-classroom"
          className="absolute inset-0 opacity-30"
          fallback={
            <div className="h-full w-full bg-gradient-to-br from-slate-900 via-[#0b0d13] to-[#080808]" />
          }
        />
        <div className="nervous-pulse relative z-10 max-w-3xl text-center">
          <p className="font-hand text-3xl text-amber-300 sm:text-4xl">
            day one... deep breath.
          </p>
          <h2 className="mt-3 font-kinetic text-3xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl">
            I WAS NERVOUS. <span className="text-[#E50914]">VERY NERVOUS.</span>
          </h2>
        </div>
      </div>
    );
  }

  if (scene.id === "sem1-seniors") {
    return (
      <div
        ref={stageRef}
        className="flex h-full w-full flex-col items-center justify-center bg-[#080808] px-6 text-center"
      >
        <p className="backlog-warning font-mono text-xs tracking-[0.3em] text-[#A0A0A0]">
          CAMPUS ADVICE FROM SENIORS
        </p>
        <h2 className="backlog-warning mt-4 font-display text-5xl tracking-[0.1em] text-white sm:text-7xl">
          &ldquo;WHATEVER YOU DO...&rdquo;
        </h2>
        <div className="backlog-warning mt-6 rounded border-2 border-[#E50914] bg-[#E50914]/15 px-8 py-4 shadow-[0_0_50px_rgba(229,9,20,0.3)]">
          <span className="font-display text-4xl tracking-[0.14em] text-[#E50914] sm:text-6xl">
            DON&apos;T GET BACKLOGS.
          </span>
        </div>
      </div>
    );
  }

  if (scene.id === "sem1-routine") {
    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center bg-[#0b0c10] px-6"
      >
        <MediaSlot
          mediaKey="sem1-classroom"
          className="absolute inset-0 opacity-35"
          fallback={
            <div className="flex h-full w-full items-center justify-center bg-[#0b0d12]">
              {/* Minimalist Chalkboard & Desks SVG */}
              <svg viewBox="0 0 800 450" className="h-full w-full opacity-45">
                <rect
                  x="160"
                  y="70"
                  width="480"
                  height="190"
                  rx="6"
                  fill="#0f291e"
                  stroke="#52525b"
                  strokeWidth="8"
                />
                <line
                  x1="200"
                  y1="130"
                  x2="450"
                  y2="130"
                  stroke="#e2e8f0"
                  strokeWidth="3"
                  opacity="0.4"
                />
                <line
                  x1="200"
                  y1="170"
                  x2="520"
                  y2="170"
                  stroke="#e2e8f0"
                  strokeWidth="3"
                  opacity="0.3"
                />
              </svg>
            </div>
          }
        />
        <div className="relative z-10 max-w-3xl text-center">
          <p className="font-mono text-xs tracking-[0.28em] text-[#A0A0A0]">
            THE SAFE STRATEGY
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-wider text-white sm:text-6xl">
            ATTEND CLASSES. STUDY DAILY. PLAY IT SAFE.
          </h2>
        </div>
      </div>
    );
  }

  if (scene.id === "sem1-montage") {
    const blocks = [
      { time: "09:00 AM", label: "Morning Lecture" },
      { time: "12:00 PM", label: "Classroom Block" },
      { time: "03:00 PM", label: "Afternoon Notes" },
      { time: "05:00 PM", label: "Pack Bag. Repeat." },
    ];
    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#09090b] px-6"
      >
        <MediaSlot
          mediaKey="sem1-classroom"
          className="absolute inset-0 opacity-35"
          fallback={<div className="h-full w-full bg-[#09090b]" />}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/75" />

        <div className="relative z-10 w-full max-w-5xl text-center">
          <p className="mb-8 font-mono text-xs tracking-[0.34em] text-[#E50914]">
            THE 9 TO 5 LOOP • DAY AFTER DAY
          </p>
          <div className="flex flex-col items-center justify-between gap-6 divide-y divide-white/15 sm:flex-row sm:divide-x sm:divide-y-0">
            {blocks.map((b) => (
              <div key={b.time} className="clock-slot flex-1 px-4 py-2 text-center">
                <p className="font-display text-5xl tracking-wider text-white sm:text-6xl">
                  {b.time}
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-widest text-white/75 uppercase">
                  {b.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (scene.id === "sem1-skill-reveal") {
    return (
      <div
        ref={stageRef}
        className="flex h-full w-full flex-col items-center justify-center bg-[#080808] px-6"
        style={{ perspective: "1200px" }}
      >
        <p className="mb-2 font-mono text-xs tracking-[0.3em] text-[#E50914]">
          SKILL REVEAL • SEMESTER 01
        </p>
        <h2 className="mb-8 text-center font-display text-4xl tracking-wider text-white sm:text-5xl">
          ACADEMIC FOUNDATIONS
        </h2>

        <div className="flex max-w-4xl flex-wrap items-center justify-center gap-6">
          {sem1Skills.map((skill) => (
            <div
              key={skill.id}
              className="sem1-glass-panel glass-panel-3d rounded-xl px-7 py-6 text-center"
            >
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#A0A0A0]">
                {skill.isPlaceholder ? "EDITABLE ENTRY" : "UNLOCKED"}
              </p>
              <p className="mt-2 font-display text-2xl tracking-wider text-white sm:text-3xl">
                {skill.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (scene.id === "sem1-exposure-reveal") {
    return (
      <div
        ref={stageRef}
        className="flex h-full w-full flex-col items-center justify-center bg-black px-6 text-center"
      >
        <h2 className="exp-question font-display text-5xl tracking-[0.12em] text-white sm:text-7xl md:text-8xl">
          PRACTICAL EXPOSURE?
        </h2>
        <p className="exp-answer mt-6 font-display text-6xl tracking-[0.18em] text-[#E50914] sm:text-8xl md:text-9xl">
          NOT YET.
        </p>
      </div>
    );
  }

  // SCENE 8: ENDING + PROGRESSION
  return (
    <div
      ref={stageRef}
      className="flex h-full w-full flex-col justify-center overflow-y-auto bg-[#080808] px-5 py-20 sm:px-10"
    >
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="text-center">
          <p className="font-display text-4xl tracking-[0.14em] text-white sm:text-6xl">
            ONE SEMESTER DOWN.
          </p>
          <p className="mt-1 font-mono text-xs tracking-[0.28em] text-[#E50914]">
            NEXT EPISODE — SEMESTER 02: THE FIRST TASTE OF REALITY
          </p>
        </div>
        <ProgressionDashboard upToEpisode="semester-01" dramatic />
      </div>
    </div>
  );
}
