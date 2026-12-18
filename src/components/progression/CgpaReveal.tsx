"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CGPA_HISTORY } from "@/data/progressionData";
import { EPISODES_ORDER } from "@/data/episodesData";
import { EpisodeId } from "@/data/types";

interface CgpaRevealProps {
  upToEpisode: EpisodeId;
  dramatic?: boolean;
}

export function CgpaReveal({ upToEpisode, dramatic = false }: CgpaRevealProps) {
  const targetIdx = EPISODES_ORDER.indexOf(upToEpisode);
  const visibleEntries = CGPA_HISTORY.filter((entry) => {
    const idx = EPISODES_ORDER.indexOf(entry.semesterId);
    return idx <= targetIdx;
  });

  const latest = visibleEntries[visibleEntries.length - 1] ?? CGPA_HISTORY[0];
  const previous =
    visibleEntries.length > 1
      ? visibleEntries[visibleEntries.length - 2]
      : null;

  const [displayVal, setDisplayVal] = useState(
    previous ? previous.cgpa : 0
  );
  const numberRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const obj = { val: previous ? previous.cgpa : Math.max(0, latest.cgpa - 1.5) };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: latest.cgpa,
        duration: dramatic ? 1.5 : 0.9,
        ease: "power3.out",
        onUpdate: () => {
          setDisplayVal(obj.val);
        },
      });
      if (numberRef.current && dramatic) {
        gsap.fromTo(
          numberRef.current,
          { scale: 1.35, opacity: 0, filter: "blur(8px)" },
          {
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.9,
            ease: "expo.out",
          }
        );
      }
    });

    return () => ctx.revert();
  }, [latest.cgpa, previous, dramatic]);

  return (
    <div className="relative overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.28em] text-[#E50914]">
            SYSTEM 01 • ACADEMIC STANDING
          </p>
          <h3 className="mt-1 font-display text-2xl tracking-wider text-white sm:text-3xl">
            CGPA PROGRESSION
          </h3>
          {latest.isPlaceholder && (
            <span className="mt-1 inline-block rounded border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
              Editable Placeholder Value
            </span>
          )}
        </div>

        <div ref={numberRef} className="text-right">
          <div className="font-display text-6xl leading-none tracking-tight text-white sm:text-7xl">
            {displayVal.toFixed(2)}
          </div>
          <p className="mt-1 font-mono text-[10px] tracking-widest text-[#A0A0A0]">
            {latest.semesterLabel} STANDING
          </p>
        </div>
      </div>

      {/* Semester-by-Semester History Strip */}
      <div className="mt-5 flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
        {CGPA_HISTORY.map((entry) => {
          const unlocked =
            EPISODES_ORDER.indexOf(entry.semesterId) <= targetIdx;
          const isCurrent = entry.semesterId === latest.semesterId;

          return (
            <div
              key={entry.semesterId}
              className={`flex min-w-[92px] flex-1 flex-col rounded px-3 py-2 transition-all ${
                isCurrent
                  ? "border border-[#E50914]/70 bg-[#E50914]/15"
                  : unlocked
                    ? "border border-white/15 bg-white/[0.04]"
                    : "border border-white/5 bg-black/40 opacity-35"
              }`}
            >
              <span className="font-mono text-[10px] tracking-wider text-[#A0A0A0]">
                {entry.semesterLabel}
              </span>
              <span className="font-display text-2xl tracking-wide text-white">
                {unlocked ? entry.cgpa.toFixed(2) : "—"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
