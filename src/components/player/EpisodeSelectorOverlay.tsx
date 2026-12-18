"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { EPISODES_DATA, EPISODES_ORDER } from "@/data/episodesData";
import { useSeriesStore } from "@/store/useSeriesStore";
import { useAudioEngine } from "@/hooks/useAudioEngine";

export function EpisodeSelectorOverlay() {
  const showEpisodeSelector = useSeriesStore((s) => s.showEpisodeSelector);
  const currentEpisodeId = useSeriesStore((s) => s.currentEpisodeId);
  const currentSceneIndex = useSeriesStore((s) => s.currentSceneIndex);
  const setShowEpisodeSelector = useSeriesStore(
    (s) => s.setShowEpisodeSelector
  );
  const playEpisode = useSeriesStore((s) => s.playEpisode);
  const goToScene = useSeriesStore((s) => s.goToScene);
  const { playSfx } = useAudioEngine();

  return (
    <AnimatePresence>
      {showEpisodeSelector && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[65] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setShowEpisodeSelector(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-white/15 bg-[#111114] p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.26em] text-[#E50914]">
                  STREAMING GUIDE • SEASON 1
                </p>
                <h2 className="font-display text-3xl tracking-wider text-white">
                  EPISODES &amp; SCENES
                </h2>
              </div>
              <button
                onClick={() => setShowEpisodeSelector(false)}
                aria-label="Close Episode Selector"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#E50914]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              {EPISODES_ORDER.map((epId) => {
                const ep = EPISODES_DATA[epId];
                const isCurrentEp = ep.id === currentEpisodeId;

                return (
                  <div
                    key={ep.id}
                    className={`rounded-lg border p-4 transition ${
                      isCurrentEp
                        ? "border-[#E50914]/70 bg-[#E50914]/10"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.22em] text-[#E50914]">
                          {ep.numberLabel} • {ep.eraLabel}
                        </span>
                        <h3 className="font-display text-2xl tracking-wide text-white">
                          {ep.title}
                        </h3>
                        <p className="text-xs text-[#A0A0A0]">{ep.subtitle}</p>
                      </div>

                      <button
                        onClick={() => {
                          playEpisode(ep.id, 0);
                          playSfx("whoosh");
                        }}
                        className="flex items-center gap-1.5 rounded bg-white px-4 py-2 text-xs font-extrabold tracking-wider text-black hover:bg-white/90"
                      >
                        <Play className="h-3.5 w-3.5 fill-black" />
                        <span>{isCurrentEp ? "RESTART" : "PLAY"}</span>
                      </button>
                    </div>

                    {/* Direct Scene Pills */}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {ep.scenes.map((scene, sIdx) => {
                        const isActiveScene =
                          isCurrentEp && sIdx === currentSceneIndex;
                        return (
                          <button
                            key={scene.id}
                            onClick={() => {
                              if (isCurrentEp) {
                                goToScene(sIdx);
                                setShowEpisodeSelector(false);
                              } else {
                                playEpisode(ep.id, sIdx);
                              }
                              playSfx("click");
                            }}
                            className={`rounded px-2.5 py-1 font-mono text-[10px] transition ${
                              isActiveScene
                                ? "bg-[#E50914] font-bold text-white"
                                : "bg-white/5 text-[#A0A0A0] hover:bg-white/15 hover:text-white"
                            }`}
                          >
                            {sIdx + 1}. {scene.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
