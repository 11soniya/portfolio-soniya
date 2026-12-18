"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { EXPOSURE_TIMELINE } from "@/data/progressionData";
import { EPISODES_ORDER } from "@/data/episodesData";
import { EpisodeId } from "@/data/types";

interface ExposureTimelineProps {
  upToEpisode: EpisodeId;
}

export function ExposureTimeline({ upToEpisode }: ExposureTimelineProps) {
  const lineRef = useRef<HTMLDivElement | null>(null);
  const targetIdx = EPISODES_ORDER.indexOf(upToEpisode);

  const reachedCount = EXPOSURE_TIMELINE.filter(
    (m) => EPISODES_ORDER.indexOf(m.episodeId) <= targetIdx
  ).length;

  const progressRatio =
    reachedCount === 0 ? 0 : reachedCount / EXPOSURE_TIMELINE.length;

  useEffect(() => {
    if (!lineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(lineRef.current, {
        scaleX: progressRatio,
        duration: 1.1,
        ease: "power3.out",
      });
    });
    return () => ctx.revert();
  }, [progressRatio]);

  return (
    <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#0b0b0d] p-5 sm:p-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] tracking-[0.28em] text-[#E50914]">
            SYSTEM 03 • QUALITATIVE ENGINEERING EVOLUTION
          </p>
          <h3 className="mt-1 font-display text-2xl tracking-wider text-white sm:text-3xl">
            PRACTICAL EXPOSURE TIMELINE
          </h3>
        </div>
        <p className="font-hand text-lg text-amber-300/90">
          from 9–5 classrooms → real-world shipping
        </p>
      </div>

      {/* Persistent Horizontal Red Timeline */}
      <div className="relative overflow-x-auto pb-2">
        <div className="relative min-w-[740px] pt-6">
          {/* Base track */}
          <div className="absolute top-[30px] left-4 right-4 h-[3px] bg-white/10" />
          {/* Growing red cinematic beam */}
          <div
            ref={lineRef}
            className="absolute top-[30px] left-4 right-4 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#E50914] via-rose-500 to-amber-400 shadow-[0_0_18px_rgba(229,9,20,0.8)]"
          />

          <div className="relative grid grid-cols-5 gap-4">
            {EXPOSURE_TIMELINE.map((milestone) => {
              const unlocked =
                EPISODES_ORDER.indexOf(milestone.episodeId) <= targetIdx;
              const isCurrent = milestone.episodeId === upToEpisode;

              return (
                <div
                  key={milestone.episodeId}
                  className={`relative pt-6 transition-opacity duration-500 ${
                    unlocked ? "opacity-100" : "opacity-30"
                  }`}
                >
                  {/* Node Marker */}
                  <div
                    className={`absolute top-[18px] left-0 flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                      isCurrent
                        ? "border-white bg-[#E50914] shadow-[0_0_20px_#E50914]"
                        : unlocked
                          ? "border-[#E50914] bg-[#080808]"
                          : "border-white/20 bg-[#080808]"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        unlocked ? "bg-white" : "bg-white/20"
                      }`}
                    />
                  </div>

                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#E50914]">
                    {milestone.semesterLabel} • {milestone.highlightTag}
                  </span>
                  <h4 className="mt-1 font-display text-xl tracking-wide text-white">
                    {milestone.phaseTitle}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#A0A0A0]">
                    {milestone.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
