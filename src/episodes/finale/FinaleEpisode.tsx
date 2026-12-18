"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { FileText, FolderGit2, Mail } from "lucide-react";
import { SceneDefinition } from "@/data/types";
import { SKILLS_DATA } from "@/data/progressionData";
import { useSeriesStore } from "@/store/useSeriesStore";
import { HandwrittenDoodle } from "@/components/player/HandwrittenDoodle";
import { MediaSlot } from "@/components/player/MediaSlot";

interface EpisodeSceneProps {
  scene: SceneDefinition;
  isPlaying: boolean;
}

export function FinaleEpisode({ scene }: EpisodeSceneProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const setViewMode = useSeriesStore((s) => s.setViewMode);
  const setShowResumeModal = useSeriesStore((s) => s.setShowResumeModal);
  const setShowContactModal = useSeriesStore((s) => s.setShowContactModal);

  useEffect(() => {
    if (!stageRef.current) return;
    const ctx = gsap.context(() => {
      if (scene.id === "finale-montage") {
        gsap.fromTo(
          ".montage-tile",
          { opacity: 0, scale: 0.85, y: 24 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            stagger: 0.14,
            duration: 0.7,
            ease: "power3.out",
          }
        );
      }
      if (scene.id === "finale-reveal") {
        gsap.fromTo(
          ".finale-beat",
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.45,
            duration: 0.75,
            ease: "power3.out",
          }
        );
      }
    }, stageRef);
    return () => ctx.revert();
  }, [scene.id]);

  if (scene.id === "finale-montage") {
    const chapters = [
      "EP 00 • RAINY PLATFORM & DREAMS",
      "EP 01 • 9 TO 5 CLASSROOMS",
      "EP 02 • INNOVATION STUDIO & NIT KURUKSHETRA",
      "EP 03 • SAHYAK & RISHIIHOOD FINALS",
      "EP 04 • IDEA MACHINE & AI WORKFLOWS",
      "EP 05 • FREELANCE & STILL BUILDING",
    ];

    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#080808] px-6 py-20 text-center"
      >
        <MediaSlot
          mediaKey="finale-creative"
          className="absolute inset-0 opacity-40"
          fallback={<div className="h-full w-full bg-[#080808]" />}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/75" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-6 flex max-w-5xl flex-wrap justify-center gap-3">
            {chapters.map((ch) => (
              <span
                key={ch}
                className="montage-tile border-l-2 border-[#E50914] bg-black/55 px-3 py-1.5 font-mono text-[10px] tracking-wider text-white/85 backdrop-blur-sm"
              >
                {ch}
              </span>
            ))}
          </div>

          <div className="flex max-w-4xl flex-wrap justify-center gap-2 opacity-75">
            {SKILLS_DATA.slice(0, 10).map((sk) => (
              <span
                key={sk.id}
                className="px-2 py-0.5 font-mono text-[10px] text-white/70"
              >
                {sk.label} •
              </span>
            ))}
          </div>

          <div className="mt-8 max-w-3xl space-y-3">
            <p className="text-sm leading-relaxed text-white/90 sm:text-lg">
              &ldquo;Throughout this journey, I learned to code, solve problems,
              build applications and turn ideas into reality.&rdquo;
            </p>
            <p className="font-display text-3xl tracking-wider text-white/75 sm:text-5xl">
              BUT THERE WAS ONE THING I HADN&apos;T REALLY MANAGED TO SHOW...
            </p>
            <p className="font-display text-5xl tracking-[0.14em] text-[#E50914] sm:text-7xl">
              MY CREATIVE SIDE.
            </p>
          </div>
        </div>

        <div className="pointer-events-none absolute top-20 right-10 z-20 hidden sm:block">
          <HandwrittenDoodle
            text="this whole series is the proof!"
            kind="spark"
            color="#FBBF24"
            delay={0.9}
          />
        </div>
      </div>
    );
  }

  // SCENE 2: FINAL REVEAL + CTAs
  return (
    <div
      ref={stageRef}
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#080808] px-6 text-center"
    >
      <MediaSlot
        mediaKey="finale-creative"
        className="absolute inset-0 opacity-50"
        fallback={<div className="h-full w-full bg-[#080808]" />}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/75" />

      <div className="relative z-10 flex flex-col items-center">
        <p className="finale-beat font-display text-4xl tracking-[0.14em] text-white/75 sm:text-6xl">
          THE END?
        </p>
        <h1 className="finale-beat mt-2 font-display text-6xl tracking-[0.12em] text-white sm:text-8xl md:text-9xl">
          NOT EVEN CLOSE.
        </h1>
        <p className="finale-beat mt-4 font-kinetic text-xl font-bold tracking-wider text-[#E50914] sm:text-3xl">
          LET&apos;S BUILD SOMETHING TOGETHER.
        </p>

        <div className="finale-beat mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => setViewMode("archive")}
            className="flex items-center gap-2 rounded-[4px] bg-[#E50914] px-6 py-3.5 text-xs font-extrabold tracking-widest text-white shadow-[0_0_32px_rgba(229,9,20,0.5)] transition hover:bg-[#f6121d]"
          >
            <FolderGit2 className="h-4 w-4" />
            <span>EXPLORE MY PROJECTS</span>
          </button>

          <button
            onClick={() => setShowResumeModal(true)}
            className="flex items-center gap-2 rounded-[4px] bg-white px-6 py-3.5 text-xs font-extrabold tracking-widest text-black transition hover:bg-white/90"
          >
            <FileText className="h-4 w-4" />
            <span>VIEW MY RESUME</span>
          </button>

          <button
            onClick={() => setShowContactModal(true)}
            className="flex items-center gap-2 rounded-[4px] bg-white/15 px-6 py-3.5 text-xs font-bold tracking-widest text-white backdrop-blur-md transition hover:bg-white/25"
          >
            <Mail className="h-4 w-4" />
            <span>CONTACT ME</span>
          </button>
        </div>
      </div>
    </div>
  );
}
