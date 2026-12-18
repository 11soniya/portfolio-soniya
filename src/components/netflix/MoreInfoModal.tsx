"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, FolderGit2, Play, X } from "lucide-react";
import { EPISODES_DATA, EPISODES_ORDER } from "@/data/episodesData";
import { PROFILE_DATA } from "@/data/profileData";
import { getMediaAsset } from "@/data/mediaConfig";
import { useSeriesStore } from "@/store/useSeriesStore";
import { useAudioEngine } from "@/hooks/useAudioEngine";
import { ProgressionDashboard } from "@/components/progression/ProgressionDashboard";

export function MoreInfoModal() {
  const [tab, setTab] = useState<"episodes" | "progression">("episodes");

  const showMoreInfo = useSeriesStore((s) => s.showMoreInfo);
  const setShowMoreInfo = useSeriesStore((s) => s.setShowMoreInfo);
  const playEpisode = useSeriesStore((s) => s.playEpisode);
  const setViewMode = useSeriesStore((s) => s.setViewMode);
  const setShowResumeModal = useSeriesStore((s) => s.setShowResumeModal);
  const { unlockAudio, playSfx } = useAudioEngine();

  const heroAsset = getMediaAsset("hero-trailer");

  return (
    <AnimatePresence>
      {showMoreInfo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/85 px-4 py-10 backdrop-blur-md"
          onClick={() => setShowMoreInfo(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-lg bg-[#141416] shadow-2xl ring-1 ring-white/15"
          >
            {/* Cinematic Top Still */}
            <div className="relative h-64 w-full overflow-hidden sm:h-80">
              {heroAsset.src && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={heroAsset.src}
                  alt="THE DEVELOPER"
                  className="h-full w-full object-cover object-[60%_20%] sm:object-center"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#141416] via-black/45 to-black/25" />

              <button
                onClick={() => setShowMoreInfo(false)}
                aria-label="Close More Info"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white transition hover:bg-[#E50914]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute bottom-5 left-6 right-6 sm:left-8">
                <p className="font-mono text-[10px] tracking-[0.28em] text-[#E50914]">
                  {PROFILE_DATA.seriesTagline}
                </p>
                <h2 className="font-display text-4xl tracking-wider text-white sm:text-6xl">
                  {PROFILE_DATA.seriesTitle}
                </h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    onClick={() => {
                      unlockAudio();
                      playEpisode("prequel", 0);
                      setTimeout(() => playSfx("netflix-tudum"), 30);
                    }}
                    className="flex items-center gap-2 rounded-[4px] bg-white px-5 py-2 text-xs font-bold text-black hover:bg-white/85"
                  >
                    <Play className="h-4 w-4 fill-black" />
                    <span>Play</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowMoreInfo(false);
                      setViewMode("archive");
                    }}
                    className="flex items-center gap-2 rounded-[4px] bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25"
                  >
                    <FolderGit2 className="h-4 w-4" />
                    <span>Engineering Archive</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowMoreInfo(false);
                      setShowResumeModal(true);
                    }}
                    className="flex items-center gap-2 rounded-[4px] bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25"
                  >
                    <FileText className="h-4 w-4" />
                    <span>Resume</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-6 p-6 sm:p-8">
              <div className="grid gap-6 sm:grid-cols-12">
                <p className="text-sm leading-relaxed text-white/90 sm:col-span-8">
                  {PROFILE_DATA.aboutBio}
                </p>
                <div className="space-y-1.5 text-xs text-[#A0A0A0] sm:col-span-4">
                  <p>
                    <span className="text-white/50">Starring:</span>{" "}
                    <span className="text-white">Soniya</span>
                  </p>
                  <p>
                    <span className="text-white/50">Genres:</span>{" "}
                    <span className="text-white">
                      Interactive Documentary, Engineering, Creative Tech
                    </span>
                  </p>
                  <p>
                    <span className="text-white/50">Status:</span>{" "}
                    <span className="text-[#E50914]">
                      Semester 05 In Progress
                    </span>
                  </p>
                </div>
              </div>

              {/* Modal Sub-Tabs: Episodes | Progression */}
              <div className="flex gap-6 border-b border-white/10">
                <button
                  onClick={() => setTab("episodes")}
                  className={`pb-2.5 text-xs font-bold tracking-widest uppercase transition ${
                    tab === "episodes"
                      ? "border-b-2 border-[#E50914] text-white"
                      : "text-[#A0A0A0] hover:text-white"
                  }`}
                >
                  Episodes (7)
                </button>
                <button
                  onClick={() => setTab("progression")}
                  className={`pb-2.5 text-xs font-bold tracking-widest uppercase transition ${
                    tab === "progression"
                      ? "border-b-2 border-[#E50914] text-white"
                      : "text-[#A0A0A0] hover:text-white"
                  }`}
                >
                  Progression &amp; Skills
                </button>
              </div>

              {tab === "episodes" ? (
                <div className="divide-y divide-white/10">
                  {EPISODES_ORDER.map((epId, idx) => {
                    const ep = EPISODES_DATA[epId];
                    const thumb = getMediaAsset(ep.thumbnailMediaKey);
                    return (
                      <button
                        key={ep.id}
                        onClick={() => {
                          unlockAudio();
                          playEpisode(ep.id, 0);
                          setTimeout(() => playSfx("whoosh"), 30);
                        }}
                        className="group flex w-full items-center gap-4 py-4 text-left transition hover:bg-white/[0.03]"
                      >
                        <span className="w-6 text-center font-display text-2xl text-white/50 group-hover:text-white">
                          {idx}
                        </span>
                        <div className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-[3px] bg-black">
                          {thumb.src && (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={thumb.src}
                              alt={ep.title}
                              className="h-full w-full object-cover"
                            />
                          )}
                          <div className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition group-hover:opacity-100">
                            <Play className="h-5 w-5 fill-white text-white" />
                          </div>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="truncate font-semibold text-white">
                              {ep.title}
                            </h4>
                            <span className="shrink-0 font-mono text-[11px] text-[#A0A0A0]">
                              {ep.durationLabel}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs text-[#A0A0A0]">
                            {ep.synopsis}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <ProgressionDashboard upToEpisode="semester-05" />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
