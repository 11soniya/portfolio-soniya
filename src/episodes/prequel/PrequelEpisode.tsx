"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SceneDefinition } from "@/data/types";
import { useAudioEngine } from "@/hooks/useAudioEngine";
import { MediaSlot } from "@/components/player/MediaSlot";
import { HandwrittenDoodle } from "@/components/player/HandwrittenDoodle";

interface EpisodeSceneProps {
  scene: SceneDefinition;
  isPlaying: boolean;
}

export function PrequelEpisode({ scene, isPlaying }: EpisodeSceneProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const trainRef = useRef<HTMLDivElement | null>(null);
  const [highlightedDoodle, setHighlightedDoodle] = useState<string | null>(
    null
  );
  const { playSfx } = useAudioEngine();

  useEffect(() => {
    if (!stageRef.current) return;

    const ctx = gsap.context(() => {
      if (scene.id === "prequel-black-screen") {
        const line1 = stageRef.current?.querySelector(".pq-line-1");
        const line2 = stageRef.current?.querySelector(".pq-line-2");
        if (line1 && line2) {
          gsap.set([line1, line2], { opacity: 0, y: 20 });
          const tl = gsap.timeline();
          tl.to(line1, { opacity: 1, y: 0, duration: 1, ease: "power3.out" })
            .to(line1, { opacity: 0, y: -15, duration: 0.7, delay: 1.6 })
            .to(line2, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out" });
        }
      }

      if (scene.id === "prequel-packing") {
        gsap.fromTo(
          ".packing-camera",
          { scale: 1.0, x: -16, y: 8 },
          { scale: 1.1, x: 14, y: -10, duration: 7.2, ease: "power1.inOut" }
        );
        gsap.fromTo(
          ".packing-item",
          { opacity: 0, y: 32, rotate: -6 },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: 0.85,
            stagger: 0.45,
            ease: "back.out(1.4)",
          }
        );
      }

      if (scene.id === "prequel-railway-station") {
        gsap.fromTo(
          ".station-camera",
          { scale: 1.08, x: -20 },
          { scale: 1.0, x: 16, duration: 8.5, ease: "sine.inOut" }
        );
      }

      if (scene.id === "prequel-train-transition" && trainRef.current) {
        playSfx("train-horn");
        gsap.fromTo(
          trainRef.current,
          { xPercent: -120 },
          {
            xPercent: 125,
            duration: 3.4,
            delay: 0.5,
            ease: "power2.inOut",
          }
        );
        gsap.to(".train-fade-black", {
          opacity: 1,
          duration: 1.0,
          delay: 3.6,
          ease: "power2.in",
        });
      }

      if (scene.id === "prequel-cliffhanger") {
        const c1 = stageRef.current?.querySelector(".cliff-1");
        const c2 = stageRef.current?.querySelector(".cliff-2");
        const c3 = stageRef.current?.querySelector(".cliff-3");
        if (c1 && c2 && c3) {
          gsap.set([c1, c2, c3], { opacity: 0, y: 24 });
          const tl = gsap.timeline();
          tl.to(c1, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" })
            .to(c2, { opacity: 1, y: 0, duration: 0.8, delay: 1.2 })
            .to(c3, { opacity: 1, y: 0, duration: 0.9, delay: 0.9 });
        }
      }
    }, stageRef);

    return () => ctx.revert();
  }, [scene.id, isPlaying, playSfx]);

  // SCENE 1: BLACK SCREEN
  if (scene.id === "prequel-black-screen") {
    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center bg-black px-6 text-center"
      >
        <p className="pq-line-1 absolute font-display text-4xl tracking-[0.14em] text-white sm:text-6xl md:text-7xl">
          EVERY JOURNEY HAS A BEGINNING.
        </p>
        <p className="pq-line-2 absolute font-display text-4xl tracking-[0.14em] text-[#E50914] sm:text-6xl md:text-7xl">
          THIS ONE STARTED WITH A DREAM.
        </p>
      </div>
    );
  }

  // SCENE 2: PACKING
  if (scene.id === "prequel-packing") {
    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0c0a09]"
      >
        <MediaSlot
          mediaKey="prequel-bedroom"
          className="packing-camera absolute inset-0 h-full w-full"
          fallback={
            <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-b from-[#1a1412] via-[#120e0d] to-[#080808]">
              {/* Warm bedroom lamp glow */}
              <div className="absolute top-12 right-1/4 h-72 w-72 rounded-full bg-amber-500/15 blur-[110px]" />

              {/* Illustrated Bedroom & Open Suitcase */}
              <svg
                viewBox="0 0 900 500"
                className="h-full max-h-[82vh] w-full max-w-5xl opacity-90"
              >
                {/* Floor */}
                <rect x="0" y="370" width="900" height="130" fill="#171210" />
                {/* Window */}
                <rect
                  x="110"
                  y="70"
                  width="200"
                  height="160"
                  rx="6"
                  fill="#0b1322"
                  stroke="#3b2f2a"
                  strokeWidth="8"
                />
                <line
                  x1="210"
                  y1="70"
                  x2="210"
                  y2="230"
                  stroke="#3b2f2a"
                  strokeWidth="4"
                />
                <line
                  x1="110"
                  y1="150"
                  x2="310"
                  y2="150"
                  stroke="#3b2f2a"
                  strokeWidth="4"
                />
                {/* Open Suitcase */}
                <g className="packing-item">
                  <rect
                    x="270"
                    y="270"
                    width="340"
                    height="140"
                    rx="14"
                    fill="#27272a"
                    stroke="#52525b"
                    strokeWidth="4"
                  />
                  <rect
                    x="286"
                    y="286"
                    width="308"
                    height="108"
                    rx="8"
                    fill="#18181b"
                  />
                  {/* Folded clothes */}
                  <rect
                    x="305"
                    y="305"
                    width="120"
                    height="36"
                    rx="6"
                    fill="#E50914"
                    opacity="0.85"
                  />
                  <rect
                    x="305"
                    y="346"
                    width="120"
                    height="32"
                    rx="6"
                    fill="#38BDF8"
                    opacity="0.7"
                  />
                </g>
                {/* Books & Notebook */}
                <g className="packing-item">
                  <rect
                    x="455"
                    y="310"
                    width="110"
                    height="24"
                    rx="3"
                    fill="#F59E0B"
                  />
                  <rect
                    x="462"
                    y="338"
                    width="104"
                    height="24"
                    rx="3"
                    fill="#10B981"
                  />
                  <rect
                    x="470"
                    y="366"
                    width="95"
                    height="18"
                    rx="3"
                    fill="#F4F4F5"
                  />
                </g>
                {/* College Bag */}
                <g className="packing-item">
                  <rect
                    x="650"
                    y="245"
                    width="120"
                    height="155"
                    rx="24"
                    fill="#1e293b"
                    stroke="#475569"
                    strokeWidth="4"
                  />
                  <rect
                    x="675"
                    y="315"
                    width="70"
                    height="55"
                    rx="10"
                    fill="#0f172a"
                  />
                </g>
              </svg>
            </div>
          }
        />

        <div className="pointer-events-none relative z-10 mt-auto mb-28 text-center">
          <span className="font-mono text-[11px] tracking-[0.32em] text-amber-200/90 drop-shadow">
            PACKING SUITCASES • BOOKS • A NEW BEGINNING
          </span>
        </div>
      </div>
    );
  }

  // SCENE 3: DREAMS AND EXPECTATIONS (Frozen background + spontaneous colourful doodles)
  if (scene.id === "prequel-dreams-doodles") {
    const doodles = [
      {
        text: "NEW START!",
        kind: "spark" as const,
        color: "#FBBF24",
        pos: "top-20 left-[6%] sm:left-[10%]",
        delay: 0.15,
        rot: -6,
      },
      {
        text: "NEW MINDSET.",
        kind: "underline" as const,
        color: "#38BDF8",
        pos: "top-24 right-[8%] sm:right-[12%]",
        delay: 0.55,
        rot: 4,
      },
      {
        text: "STUDY HARD.",
        kind: "circle" as const,
        color: "#4ADE80",
        pos: "top-[36%] left-[5%] sm:left-[14%]",
        delay: 0.95,
        rot: -3,
      },
      {
        text: "MAKE MY PARENTS PROUD.",
        kind: "star" as const,
        color: "#FB7185",
        pos: "top-[34%] right-[5%] sm:right-[10%]",
        delay: 1.4,
        rot: 3,
      },
      {
        text: "MAKE MY DREAMS COME TRUE.",
        kind: "arrow-curve" as const,
        color: "#C084FC",
        pos: "bottom-[32%] left-[7%] sm:left-[16%]",
        delay: 1.85,
        rot: -4,
      },
      {
        text: "EARN BIG.",
        kind: "rocket" as const,
        color: "#F97316",
        pos: "bottom-[30%] right-[12%] sm:right-[18%]",
        delay: 2.3,
        rot: 5,
      },
      {
        text: "THIS IS MY TIME.",
        kind: "arrow-right" as const,
        color: "#E50914",
        pos: "bottom-24 left-1/2 -translate-x-1/2",
        delay: 2.75,
        rot: -2,
      },
    ];

    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0a0a0c]"
      >
        {/* Frozen Bedroom Frame Backdrop */}
        <MediaSlot
          mediaKey="prequel-bedroom"
          showBadge={false}
          className="absolute inset-0 opacity-45 brightness-75 saturate-75"
          fallback={
            <div className="h-full w-full bg-gradient-to-br from-[#1b1512] via-[#0e0c10] to-[#080808]" />
          }
        />
        <div className="pointer-events-none absolute inset-0 bg-black/45" />

        {/* Protagonist Freeze-Frame Center Mark */}
        <div className="relative z-10 flex flex-col items-center">
          <p className="font-display text-5xl tracking-[0.22em] text-white/95 drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] sm:text-7xl">
            SONIYA
          </p>
          <span className="mt-1 font-mono text-[10px] tracking-[0.35em] text-white/70">
            FREEZE FRAME • DAY ZERO
          </span>
        </div>

        {/* Colourful Handwritten Doodles */}
        {doodles.map((d) => (
          <div key={d.text} className={`absolute z-20 ${d.pos}`}>
            <HandwrittenDoodle
              text={d.text}
              kind={d.kind}
              color={d.color}
              delay={d.delay}
              rotateDeg={d.rot}
              highlighted={highlightedDoodle === d.text}
              onClick={() => {
                setHighlightedDoodle(d.text);
                playSfx("doodle-pop");
              }}
            />
          </div>
        ))}
      </div>
    );
  }

  // SCENE 4: RAILWAY STATION
  if (scene.id === "prequel-railway-station") {
    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#080b10]"
      >
        <MediaSlot
          mediaKey="prequel-station"
          className="station-camera absolute inset-0 h-full w-full"
          fallback={<div className="h-full w-full bg-[#080b10]" />}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "repeating-linear-gradient(105deg, transparent, transparent 22px, rgba(186,230,253,0.22) 23px)",
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/60" />

        {/* Doodles near protagonist */}
        <div className="absolute top-[22%] left-[10%] z-20 sm:left-[18%]">
          <HandwrittenDoodle
            text="WHAT'S NEXT?"
            kind="arrow-curve"
            color="#38BDF8"
            delay={0.4}
            rotateDeg={-5}
          />
        </div>
        <div className="absolute top-[26%] right-[8%] z-20 sm:right-[16%]">
          <HandwrittenDoodle
            text="SO MANY POSSIBILITIES."
            kind="spark"
            color="#FBBF24"
            delay={1.1}
            rotateDeg={4}
          />
        </div>
        <div className="absolute bottom-[28%] left-1/2 z-20 -translate-x-1/2">
          <HandwrittenDoodle
            text="LET'S DO THIS."
            kind="underline"
            color="#4ADE80"
            delay={1.8}
            rotateDeg={-2}
          />
        </div>
      </div>
    );
  }

  // SCENE 5: TRAIN TRANSITION
  if (scene.id === "prequel-train-transition") {
    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#090d14]"
      >
        <MediaSlot
          mediaKey="prequel-train"
          className="absolute inset-0"
          fallback={
            <div className="relative flex h-full w-full items-center justify-center bg-[#090d14]">
              <MediaSlot
                mediaKey="prequel-station"
                className="absolute inset-0 opacity-60 blur-[1.5px]"
                fallback={<div className="h-full w-full bg-[#090d14]" />}
              />
              {/* Passing Express Train SVG with motion blur */}
              <div
                ref={trainRef}
                className="relative z-10 flex items-center drop-shadow-[0_20px_50px_rgba(0,0,0,0.95)]"
                style={{ filter: "blur(0.7px)" }}
              >
                <div className="flex gap-2">
                  {[0, 1, 2, 3].map((coach) => (
                    <div
                      key={coach}
                      className="flex h-36 w-72 flex-col justify-between rounded-md border-2 border-sky-300/30 bg-gradient-to-b from-[#1e3a8a] via-[#1d4ed8] to-[#0f172a] p-4 sm:h-44 sm:w-88"
                    >
                      <div className="h-1.5 w-full bg-amber-400/80" />
                      <div className="grid grid-cols-5 gap-2">
                        {[0, 1, 2, 3, 4].map((w) => (
                          <div
                            key={w}
                            className="h-10 rounded-sm bg-amber-100/85 shadow-[0_0_12px_rgba(254,243,199,0.5)]"
                          />
                        ))}
                      </div>
                      <div className="h-2 w-full bg-zinc-900" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          }
        />

        <div className="train-fade-black pointer-events-none absolute inset-0 bg-black opacity-0" />
      </div>
    );
  }

  // SCENE 6: CLIFFHANGER
  return (
    <div
      ref={stageRef}
      className="relative flex h-full w-full flex-col items-center justify-center bg-black px-6 text-center"
    >
      <p className="cliff-1 max-w-4xl font-display text-3xl tracking-[0.12em] text-white sm:text-5xl md:text-6xl">
        SONIYA DIDN&apos;T KNOW WHICH INFINITE WORLD SHE WAS ABOUT TO ENTER.
      </p>
      <p className="cliff-2 mt-6 font-kinetic text-xl font-bold tracking-wider text-[#E50914] sm:text-3xl">
        THE JOURNEY WAS JUST BEGINNING.
      </p>
      <div className="cliff-3 mt-10 rounded border border-white/20 bg-white/5 px-6 py-3">
        <span className="font-mono text-xs tracking-[0.28em] text-[#A0A0A0]">
          COMING UP NEXT
        </span>
        <p className="mt-1 font-display text-2xl tracking-[0.15em] text-white sm:text-3xl">
          SEMESTER 01 — THE CLASSROOM ERA.
        </p>
      </div>
    </div>
  );
}
