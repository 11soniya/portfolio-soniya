"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, X } from "lucide-react";
import { useSeriesStore } from "@/store/useSeriesStore";
import { AnimeEventEyes } from "./AnimeEventEyes";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function MoreInfoModal() {
  const showMoreInfo = useSeriesStore((s) => s.showMoreInfo);
  const setShowMoreInfo = useSeriesStore((s) => s.setShowMoreInfo);
  const viewMode = useSeriesStore((s) => s.viewMode);
  const setViewMode = useSeriesStore((s) => s.setViewMode);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    if (!showMoreInfo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowMoreInfo(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showMoreInfo, setShowMoreInfo]);

  const handleExplorePortfolio = () => {
    setShowMoreInfo(false);
    const scrollToPortfolio = () => {
      const target = document.getElementById("episodes");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    if (viewMode !== "home") {
      setViewMode("home");
      setTimeout(scrollToPortfolio, 120);
    } else {
      scrollToPortfolio();
    }
  };

  return (
    <AnimatePresence>
      {showMoreInfo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={() => setShowMoreInfo(false)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="more-info-series-title"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 6 }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[380px] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#101013] shadow-[0_32px_85px_rgba(0,0,0,0.92)]"
          >
            {/* Subtle Close Button */}
            <button
              type="button"
              onClick={() => setShowMoreInfo(false)}
              aria-label="Close More Info"
              className="absolute top-3.5 right-3.5 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white/75 transition hover:bg-black/75 hover:text-white focus:outline-none"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Clean Subtle Crop of Existing Anime Artwork */}
            <div className="relative h-[176px] w-full overflow-hidden bg-[#4F1524] sm:h-[192px]">
              <AnimeEventEyes
                eventId="exp-paranox-rishihood"
                variant="partial-eye-crop"
                reducedMotion={reducedMotion}
              />
            </div>

            {/* Minimal Dark Series Info Panel */}
            <div className="bg-[#101013] px-7 py-6 text-center">
              <p className="font-mono text-[9.5px] tracking-[0.28em] text-[#E50914] uppercase">
                THE SERIES
              </p>

              <h3
                id="more-info-series-title"
                className="mt-2 font-display text-4xl leading-none tracking-[0.12em] text-white"
              >
                THE DEVELOPER
              </h3>

              <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                An interactive documentary following my journey through college,
                competitions, experiments and real-world software projects.
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-[10.5px] tracking-[0.06em] text-zinc-300/90">
                <span>7 Episodes</span>
                <span aria-hidden="true" className="text-zinc-600">
                  ·
                </span>
                <span>6 Projects</span>
                <span aria-hidden="true" className="text-zinc-600">
                  ·
                </span>
                <span>Semester 05 — In Progress</span>
              </div>

              <button
                type="button"
                onClick={handleExplorePortfolio}
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-xs font-medium tracking-[0.06em] text-white/90 transition hover:border-white/30 hover:bg-white/[0.09] hover:text-white focus:outline-none"
              >
                <span>Explore Portfolio</span>
                <ArrowDownRight className="h-3.5 w-3.5 text-white/65" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
