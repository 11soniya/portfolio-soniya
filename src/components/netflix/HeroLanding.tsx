"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  Film,
  Info,
  Play,
  Plus,
  Volume2,
  X,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";
import { getMediaAsset } from "@/data/mediaConfig";
import { EpisodeId } from "@/data/types";
import { useSeriesStore } from "@/store/useSeriesStore";
import { useAudioEngine } from "@/hooks/useAudioEngine";
import { EpisodesSection } from "./EpisodesSection";

interface HeroLandingProps {
  carouselRef: React.RefObject<HTMLDivElement | null>;
}

export function HeroLanding({ carouselRef }: HeroLandingProps) {
  const [trailerOpen, setTrailerOpen] = useState(false);

  const inMyList = useSeriesStore((s) => s.inMyList);

  const unlockAudioAndStart = useSeriesStore((s) => s.unlockAudioAndStart);
  const toggleMyList = useSeriesStore((s) => s.toggleMyList);
  const setShowMoreInfo = useSeriesStore((s) => s.setShowMoreInfo);

  const { unlockAudio, playSfx } = useAudioEngine();

  const heroAsset = getMediaAsset("hero-trailer");

  const handlePlaySeries = (epId: EpisodeId = "prequel") => {
    unlockAudio();
    unlockAudioAndStart(epId, 0);
    setTimeout(() => playSfx("netflix-tudum"), 40);
  };

  const scrollToEpisodes = () => {
    carouselRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="w-full bg-[#080808] text-white">
      {/* 1. DEDICATED FULL-SCREEN CINEMATIC HERO (Full-width edge-to-edge on desktop, stacked cleanly on mobile) */}
      <section className="relative flex w-full flex-col justify-end overflow-hidden bg-[#080808] pt-16 md:h-[88vh] md:min-h-[600px] md:max-h-[900px] md:pt-0 lg:h-[90vh]">
        {/* Mobile: Full uncropped 16:9 artwork cleanly framed at top; Desktop: Full-width edge-to-edge stage */}
        <div className="relative aspect-video w-full overflow-hidden md:pointer-events-none md:absolute md:inset-0 md:aspect-auto md:h-full">
          {heroAsset.src ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={heroAsset.src}
              alt="THE DEVELOPER starring Soniya"
              className="h-full w-full object-contain object-center md:object-cover md:object-[50%_18%]"
            />
          ) : null}

          {/* Subtle Left Readability Scrim (Desktop) */}
          <div
            className="hidden md:block md:absolute md:inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(8,8,8,0.82) 0%, rgba(8,8,8,0.42) 32%, rgba(8,8,8,0.06) 58%, rgba(8,8,8,0) 88%, rgba(8,8,8,0.75) 100%)",
            }}
          />

          {/* Smooth Top Nav Contrast & Seamless Bottom Fade into Episode Browser */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(8,8,8,0.5) 0%, rgba(8,8,8,0) 22%, rgba(8,8,8,0) 68%, rgba(8,8,8,0.86) 92%, #080808 100%)",
            }}
          />
        </div>

        {/* Left-Aligned Series Identity & Action Controls */}
        <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 pt-4 pb-12 sm:px-10 md:pt-28 md:pb-16 lg:pb-20">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-2.5 flex items-center gap-2.5"
            >
              <span className="flex h-5 w-4 items-center justify-center rounded-[2px] bg-[#E50914] font-display text-sm leading-none text-white">
                S
              </span>
              <span className="text-[11px] font-bold tracking-[0.34em] text-white/90">
                AN ORIGINAL INTERACTIVE SERIES
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="netflix-text-shadow font-display text-6xl leading-[0.88] tracking-[0.06em] text-white sm:text-8xl lg:text-[6.5rem]"
            >
              {PROFILE_DATA.seriesTitle}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-4 flex flex-wrap items-center gap-2.5 text-xs font-medium text-white/85 sm:text-sm"
            >
              <span className="font-bold text-emerald-400">99% Match</span>
              <span className="text-white/40">•</span>
              <span>{PROFILE_DATA.releaseYear}</span>
              <span className="rounded-[3px] border border-white/35 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-white/90">
                {PROFILE_DATA.maturityRating}
              </span>
              <span>7 Episodes</span>
              <span className="rounded-[3px] border border-white/35 px-1.5 py-0.5 font-mono text-[10px] text-white/90">
                HD
              </span>
              <span className="text-white/40">•</span>
              <span className="font-semibold text-white">
                Starring {PROFILE_DATA.protagonistName}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-4 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg"
            >
              {PROFILE_DATA.synopsis}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <button
                onClick={() => handlePlaySeries("prequel")}
                className="flex items-center gap-2 rounded-[6px] bg-white px-6 py-2.5 text-sm font-bold tracking-wide text-black shadow-lg transition hover:bg-white/90 sm:px-7 sm:py-3"
              >
                <Play className="h-5 w-5 fill-black" />
                <span>Play</span>
              </button>

              <button
                onClick={() => {
                  unlockAudio();
                  setTrailerOpen(true);
                  playSfx("whoosh");
                }}
                className="flex items-center gap-2 rounded-[6px] bg-white/15 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/25 sm:py-3"
              >
                <Film className="h-4 w-4" />
                <span>Trailer</span>
              </button>

              <button
                onClick={() => {
                  toggleMyList();
                  playSfx("click");
                }}
                className="flex items-center gap-2 rounded-[6px] bg-white/15 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/25 sm:py-3"
                aria-label={inMyList ? "Remove from My List" : "Add to My List"}
              >
                {inMyList ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>In My List</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    <span>Add to My List</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setShowMoreInfo(true)}
                className="flex items-center gap-2 rounded-[6px] bg-white/15 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/25 sm:py-3"
              >
                <Info className="h-4 w-4" />
                <span>More Info</span>
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-5 flex items-center gap-2 text-xs text-white/60"
            >
              <Volume2 className="h-3.5 w-3.5 text-[#E50914]" />
              <span>
                Audio experience &amp; subtitles begin when you press Play.
              </span>
            </motion.p>
          </div>
        </div>

        {/* Subtle Bottom Scroll Cue */}
        <button
          onClick={scrollToEpisodes}
          aria-label="Scroll to Episodes"
          className="hidden md:flex md:absolute md:bottom-4 md:left-1/2 md:z-10 md:-translate-x-1/2 items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] text-white/55 transition hover:text-white"
        >
          <span>EPISODES</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </button>
      </section>

      {/* 2. EPISODE BROWSING SECTION BELOW THE HERO */}
      <EpisodesSection sectionRef={carouselRef} />

      {/* INLINE TRAILER PREVIEW OVERLAY */}
      <AnimatePresence>
        {trailerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setTrailerOpen(false)}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-white/15 bg-[#0d0d10] shadow-2xl"
            >
              <button
                onClick={() => setTrailerOpen(false)}
                aria-label="Close Trailer"
                className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#E50914]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-video w-full overflow-hidden">
                {heroAsset.src && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={heroAsset.src}
                    alt="Series Trailer Preview"
                    className="h-full w-full object-cover opacity-75"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d10] via-black/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10">
                  <p className="font-mono text-[11px] tracking-[0.28em] text-[#E50914]">
                    OFFICIAL INTERACTIVE TRAILER
                  </p>
                  <h3 className="mt-1 font-display text-4xl tracking-wider text-white sm:text-6xl">
                    THE DEVELOPER — SEASON 1
                  </h3>
                  <p className="mt-2 max-w-xl text-sm text-white/85">
                    From an Indian railway station and 9-to-5 classrooms to
                    robotics arenas, hackathon finals, and building real
                    products.
                  </p>
                  <button
                    onClick={() => {
                      setTrailerOpen(false);
                      handlePlaySeries("prequel");
                    }}
                    className="mt-5 flex items-center gap-2 rounded-[6px] bg-white px-6 py-2.5 text-sm font-bold text-black hover:bg-white/90"
                  >
                    <Play className="h-4 w-4 fill-black" />
                    <span>Watch Episode 00</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
