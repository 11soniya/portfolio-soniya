"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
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

export function EpisodesComingSoonModal() {
  const showComingSoonModal = useSeriesStore((s) => s.showComingSoonModal);
  const setShowComingSoonModal = useSeriesStore(
    (s) => s.setShowComingSoonModal
  );

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    if (!showComingSoonModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowComingSoonModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showComingSoonModal, setShowComingSoonModal]);

  return (
    <AnimatePresence>
      {showComingSoonModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={() => setShowComingSoonModal(false)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="episodes-coming-soon-title"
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
              onClick={() => setShowComingSoonModal(false)}
              aria-label="Close Coming Soon"
              className="absolute top-3.5 right-3.5 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white/75 transition hover:bg-black/75 hover:text-white focus:outline-none"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Clean Blinking Anime Eye Close-Up Frame */}
            <div className="relative h-[176px] w-full overflow-hidden bg-[#6E1A26] sm:h-[192px]">
              <AnimeEventEyes
                eventId="exp-iit-ropar"
                variant="extreme-eye-hair"
                reducedMotion={reducedMotion}
              />
            </div>

            {/* Minimal Dark Coming Soon Panel */}
            <div className="bg-[#101013] px-7 py-6 text-center">
              <p className="font-mono text-[9.5px] tracking-[0.28em] text-[#E50914] uppercase">
                EPISODES · SEASON 01
              </p>
              <h3
                id="episodes-coming-soon-title"
                className="mt-2 font-display text-4xl leading-none tracking-[0.12em] text-white"
              >
                COMING SOON
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Interactive episodes are currently in production.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
