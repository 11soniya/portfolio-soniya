"use client";

import React from "react";
import { EpisodeId } from "@/data/types";
import { CgpaReveal } from "./CgpaReveal";
import { SkillsCloud } from "./SkillsCloud";
import { ExposureTimeline } from "./ExposureTimeline";

interface ProgressionDashboardProps {
  upToEpisode: EpisodeId;
  dramatic?: boolean;
  compactOnHome?: boolean;
}

export function ProgressionDashboard({
  upToEpisode,
  dramatic = false,
  compactOnHome = false,
}: ProgressionDashboardProps) {
  return (
    <div className="space-y-5">
      {compactOnHome && (
        <div className="mb-2">
          <p className="font-mono text-[11px] tracking-[0.28em] text-[#E50914]">
            THREE PERSISTENT PROGRESSION SYSTEMS
          </p>
          <h2 className="mt-1 font-display text-3xl tracking-[0.08em] text-white sm:text-4xl">
            THE EVOLUTION SO FAR
          </h2>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <CgpaReveal upToEpisode={upToEpisode} dramatic={dramatic} />
        </div>
        <div className="lg:col-span-7">
          <SkillsCloud
            upToEpisode={upToEpisode}
            animateEntrance={dramatic}
          />
        </div>
      </div>

      <ExposureTimeline upToEpisode={upToEpisode} />
    </div>
  );
}
