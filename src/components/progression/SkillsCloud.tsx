"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { SKILLS_DATA } from "@/data/progressionData";
import { EPISODES_ORDER } from "@/data/episodesData";
import { EpisodeId } from "@/data/types";

interface SkillsCloudProps {
  upToEpisode: EpisodeId;
  animateEntrance?: boolean;
}

export function SkillsCloud({
  upToEpisode,
  animateEntrance = true,
}: SkillsCloudProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const targetIdx = EPISODES_ORDER.indexOf(upToEpisode);

  const accumulatedSkills = SKILLS_DATA.filter((skill) => {
    const idx = EPISODES_ORDER.indexOf(skill.introducedIn);
    return idx <= targetIdx;
  });

  useEffect(() => {
    if (!animateEntrance || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".skill-glass-shard");
      gsap.fromTo(
        panels,
        {
          opacity: 0,
          y: 36,
          x: (i) => (i % 2 === 0 ? -45 : 45),
          rotateX: 28,
          rotateY: (i) => (i % 2 === 0 ? -18 : 18),
          scale: 0.86,
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          rotateX: 0,
          rotateY: (i) => (i % 2 === 0 ? -4 : 4),
          scale: 1,
          duration: 0.72,
          stagger: 0.06,
          ease: "power3.out",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [upToEpisode, animateEntrance]);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent p-5 sm:p-6"
      style={{ perspective: "1000px" }}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] tracking-[0.28em] text-[#E50914]">
            SYSTEM 02 • CUMULATIVE CAPABILITIES
          </p>
          <h3 className="mt-1 font-display text-2xl tracking-wider text-white sm:text-3xl">
            ACCUMULATED SKILLS ({accumulatedSkills.length})
          </h3>
        </div>
        <span className="font-hand text-lg text-sky-300/90">
          every chapter stays stacked
        </span>
      </div>

      {accumulatedSkills.length === 0 ? (
        <p className="py-4 font-mono text-xs text-[#A0A0A0]">
          Skills begin unlocking from Semester 01 onward.
        </p>
      ) : (
        <div className="flex flex-wrap gap-3 py-2">
          {accumulatedSkills.map((skill, idx) => {
            const isNewest = skill.introducedIn === upToEpisode;
            const tilt = idx % 3 === 0 ? "-1.5deg" : idx % 3 === 1 ? "1.5deg" : "-0.5deg";
            return (
              <div
                key={skill.id}
                className={`skill-glass-shard glass-panel-3d relative rounded-md px-3.5 py-2 transition-transform duration-300 hover:scale-105 ${
                  isNewest ? "ring-1 ring-[#E50914]/70" : ""
                }`}
                style={{
                  transform: `rotate(${tilt})`,
                }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: skill.accentColor }}
                  />
                  <span className="text-xs font-semibold tracking-wide text-white sm:text-sm">
                    {skill.label}
                  </span>
                  {isNewest && (
                    <span className="rounded bg-[#E50914] px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-white">
                      NEW
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
