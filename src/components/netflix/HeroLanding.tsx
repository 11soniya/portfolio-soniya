"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  Info,
  Play,
  Plus,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";
import { getMediaAsset } from "@/data/mediaConfig";
import { useSeriesStore } from "@/store/useSeriesStore";
import { useAudioEngine } from "@/hooks/useAudioEngine";
import { EpisodesSection } from "./EpisodesSection";

interface HeroLandingProps {
  carouselRef: React.RefObject<HTMLDivElement | null>;
}

export function HeroLanding({ carouselRef }: HeroLandingProps) {
  const inMyList = useSeriesStore((s) => s.inMyList);

  const toggleMyList = useSeriesStore((s) => s.toggleMyList);
  const setShowMoreInfo = useSeriesStore((s) => s.setShowMoreInfo);
  const setShowComingSoonModal = useSeriesStore(
    (s) => s.setShowComingSoonModal
  );

  const { playSfx } = useAudioEngine();

  const heroAsset = getMediaAsset("hero-trailer");

  const handleOpenEpisodesComingSoon = () => {
    playSfx("click");
    setShowComingSoonModal(true);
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
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-normal tracking-wide text-white/60 sm:text-xs"
            >
              <span className="font-medium text-emerald-400/90">99% Match</span>
              <span className="text-white/25">·</span>
              <span>{PROFILE_DATA.releaseYear}</span>
              <span className="rounded-[2px] border border-white/20 px-1 py-px text-[9.5px] tracking-wider text-white/65">
                {PROFILE_DATA.maturityRating}
              </span>
              <span>7 Episodes</span>
              <span className="rounded-[2px] border border-white/20 px-1 py-px font-mono text-[9.5px] text-white/65">
                HD
              </span>
              <span className="text-white/25">·</span>
              <span className="text-white/75">
                Starring {PROFILE_DATA.protagonistName}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="mt-3 max-w-md text-[13px] leading-relaxed font-normal text-white/70 sm:text-sm"
            >
              {PROFILE_DATA.synopsis}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-5 flex flex-wrap items-center gap-2.5"
            >
              <button
                onClick={handleOpenEpisodesComingSoon}
                className="flex items-center gap-1.5 rounded-[5px] bg-white px-4 py-2 text-xs font-bold tracking-wide text-black shadow-lg transition hover:bg-white/90"
              >
                <Play className="h-3.5 w-3.5 fill-black" />
                <span>Play</span>
              </button>

              <button
                onClick={() => {
                  toggleMyList();
                  playSfx("click");
                }}
                className="flex items-center gap-1.5 rounded-[5px] bg-white/15 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/25"
                aria-label={inMyList ? "Remove from My List" : "Add to My List"}
              >
                {inMyList ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>In My List</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add to My List</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setShowMoreInfo(true)}
                className="flex items-center gap-1.5 rounded-[5px] bg-white/15 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/25"
              >
                <Info className="h-3.5 w-3.5" />
                <span>More Info</span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Bottom Episodes Cue */}
        <button
          onClick={handleOpenEpisodesComingSoon}
          aria-label="Episodes Coming Soon"
          className="hidden md:flex md:absolute md:bottom-4 md:left-1/2 md:z-10 md:-translate-x-1/2 items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] text-white/55 transition hover:text-white"
        >
          <span>EPISODES</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </button>
      </section>

      {/* 2. EXPERIENCES FILM ROLL SECTION BELOW THE HERO */}
      <EpisodesSection sectionRef={carouselRef} />
    </div>
  );
}
