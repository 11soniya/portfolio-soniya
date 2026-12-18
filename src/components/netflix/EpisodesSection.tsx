"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { EPISODES_DATA, EPISODES_ORDER } from "@/data/episodesData";
import { getMediaAsset } from "@/data/mediaConfig";
import { useSeriesStore } from "@/store/useSeriesStore";
import { useAudioEngine } from "@/hooks/useAudioEngine";

interface EpisodesSectionProps {
  sectionRef: React.RefObject<HTMLDivElement | null>;
}

const SEASON_OPTIONS = [
  { id: "s1" as const, label: "Season 1", meta: "7 Episodes" },
  { id: "upcoming" as const, label: "Season 2", meta: "Coming Soon" },
];

function getCircularOffset(index: number, active: number, total: number) {
  let offset = index - active;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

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

export function EpisodesSection({ sectionRef }: EpisodesSectionProps) {
  const [selectedSeason, setSelectedSeason] = useState<"s1" | "upcoming">("s1");
  const [seasonMenuOpen, setSeasonMenuOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [stageWidth, setStageWidth] = useState(1200);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const seasonDropdownRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const playEpisode = useSeriesStore((s) => s.playEpisode);
  const { unlockAudio, playSfx } = useAudioEngine();

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const total = EPISODES_ORDER.length;

  // Measure carousel stage width responsively so center + neighbor geometry stays exact
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setStageWidth(entry.contentRect.width);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [selectedSeason]);

  // Close custom season selector on outside click or Escape
  useEffect(() => {
    if (!seasonMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (
        seasonDropdownRef.current &&
        !seasonDropdownRef.current.contains(e.target as Node)
      ) {
        setSeasonMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSeasonMenuOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [seasonMenuOpen]);

  const selectEpisodeIndex = useCallback(
    (nextIndex: number) => {
      const wrapped = ((nextIndex % total) + total) % total;
      setActiveIdx(wrapped);
      playSfx("click");
    },
    [total, playSfx]
  );

  const stepEpisode = useCallback(
    (delta: number) => {
      selectEpisodeIndex(activeIdx + delta);
    },
    [activeIdx, selectEpisodeIndex]
  );

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepEpisode(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepEpisode(1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      stepEpisode(dx < 0 ? 1 : -1);
    }
  };

  const handleLaunchEpisode = (idx: number) => {
    const epId = EPISODES_ORDER[idx];
    unlockAudio();
    playEpisode(epId, 0);
    setTimeout(() => playSfx("whoosh"), 30);
  };

  // Responsive carousel geometry: 1 primary episode on mobile (<640px), centered + 2 balanced neighbors on tablet/desktop
  const isMobile = stageWidth < 640;
  const isTablet = stageWidth >= 640 && stageWidth < 1024;

  const cardWidth = isMobile
    ? Math.max(260, stageWidth)
    : isTablet
      ? Math.round(stageWidth * 0.64)
      : Math.min(680, Math.round(stageWidth * 0.52));

  const cardHeight = Math.round((cardWidth * 9) / 16);
  const sideScale = isTablet ? 0.8 : 0.82;
  const gap = isTablet ? 18 : 26;
  const neighborOffsetX =
    cardWidth / 2 + gap + (cardWidth * sideScale) / 2;

  const stageHeight = cardHeight + 36;
  const activeSeasonObj =
    SEASON_OPTIONS.find((s) => s.id === selectedSeason) ?? SEASON_OPTIONS[0];
  const activeEpisodeId = EPISODES_ORDER[activeIdx];
  const activeEpisode = EPISODES_DATA[activeEpisodeId];
  const formattedIndex = String(activeIdx).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");
  const formattedCounterCurrent = String(activeIdx + 1).padStart(2, "0");

  return (
    <section
      id="episodes"
      ref={sectionRef}
      className="relative z-10 w-full scroll-mt-20 overflow-hidden bg-[#080808] pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Subtle Ambient Stage Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[480px] -translate-y-1/2"
        style={{
          background:
            "radial-gradient(ellipse 52% 48% at 50% 50%, rgba(229, 9, 20, 0.08) 0%, rgba(24, 24, 30, 0.14) 48%, transparent 78%)",
        }}
      />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-10"
      >
        {/* 1. STRUCTURED SECTION HEADER & CONTROLS */}
        <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <h2 className="font-display text-4xl leading-none tracking-[0.08em] text-white sm:text-5xl">
                EPISODES
              </h2>

              {/* Custom Minimal Streaming Season Selector */}
              <div ref={seasonDropdownRef} className="relative">
                <button
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={seasonMenuOpen}
                  aria-label="Select Season"
                  onClick={() => setSeasonMenuOpen((v) => !v)}
                  className="inline-flex items-center gap-2.5 rounded-md border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium tracking-wide text-white/90 transition hover:border-white/30 hover:bg-white/[0.08] focus:outline-none"
                >
                  <span>{activeSeasonObj.label}</span>
                  <span className="text-white/30">·</span>
                  <span className="text-white/55">{activeSeasonObj.meta}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-white/60 transition-transform duration-200 ${
                      seasonMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {seasonMenuOpen && (
                    <motion.div
                      role="listbox"
                      aria-label="Seasons"
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: "easeOut" }}
                      className="absolute top-full left-0 z-50 mt-2 w-56 overflow-hidden rounded-lg border border-white/15 bg-[#121215]/95 p-1 shadow-2xl backdrop-blur-xl"
                    >
                      {SEASON_OPTIONS.map((option) => {
                        const selected = option.id === selectedSeason;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onClick={() => {
                              setSelectedSeason(option.id);
                              setSeasonMenuOpen(false);
                              playSfx("click");
                            }}
                            className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs transition ${
                              selected
                                ? "bg-white/[0.08] text-white"
                                : "text-white/70 hover:bg-white/[0.05] hover:text-white"
                            }`}
                          >
                            <div>
                              <span className="font-medium">{option.label}</span>
                              <span className="ml-2 text-white/45">
                                {option.meta}
                              </span>
                            </div>
                            {selected && (
                              <Check className="h-3.5 w-3.5 text-[#E50914]" />
                            )}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#A0A0A0]">
              From pre-college dreams to robotics arenas, hackathons, and
              building real software.
            </p>
          </div>

          {/* Right Header Carousel Controls & Counter */}
          {selectedSeason === "s1" && (
            <div className="hidden items-center gap-4 sm:flex">
              <span className="font-mono text-xs tracking-[0.22em] text-white/45">
                <span className="text-white/90">{formattedCounterCurrent}</span>
                <span className="mx-1 text-white/25">/</span>
                <span>{formattedTotal}</span>
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepEpisode(-1)}
                  aria-label="Previous episode"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition hover:scale-105 hover:border-white/35 hover:bg-white/[0.09] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepEpisode(1)}
                  aria-label="Next episode"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition hover:scale-105 hover:border-white/35 hover:bg-white/[0.09] hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 2. SEASON CONTENT */}
        {selectedSeason === "upcoming" ? (
          <div className="mt-10 rounded-xl border border-white/10 bg-[#0e0e11] px-6 py-16 text-center shadow-[0_24px_64px_rgba(0,0,0,0.75)]">
            <p className="font-mono text-[11px] tracking-[0.28em] text-[#E50914] uppercase">
              SEASON 2 — IN DEVELOPMENT
            </p>
            <h3 className="mt-3 font-display text-3xl tracking-[0.08em] text-white sm:text-4xl">
              SEMESTERS 06–08 &amp; BEYOND
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#A0A0A0]">
              Season 1 is currently live through Semester 05. New chapters and
              shipped builds will drop here as the story continues.
            </p>
          </div>
        ) : (
          <div className="mt-8 sm:mt-10">
            {/* 3. MAIN STREAMING CAROUSEL STAGE */}
            <div
              ref={stageRef}
              role="region"
              aria-roledescription="carousel"
              aria-label="Season 1 Episodes"
              tabIndex={0}
              onKeyDown={handleStageKeyDown}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative mx-auto w-full select-none focus:outline-none"
              style={{ height: `${stageHeight}px` }}
            >
              {/* Soft Red Ambient Aura Behind Active Center Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-500"
                style={{
                  width: `${Math.round(cardWidth * 0.85)}px`,
                  height: `${Math.round(cardHeight * 0.72)}px`,
                  background:
                    "radial-gradient(circle, rgba(229,9,20,0.2) 0%, rgba(229,9,20,0.05) 55%, transparent 80%)",
                }}
              />

              {/* Centered Track with Clipped Outer Boundaries */}
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
                {EPISODES_ORDER.map((epId, idx) => {
                  const ep = EPISODES_DATA[epId];
                  const thumb = getMediaAsset(ep.thumbnailMediaKey);
                  const offset = getCircularOffset(idx, activeIdx, total);
                  const abs = Math.abs(offset);
                  const isCenter = offset === 0;
                  const isNeighbor = abs === 1 && !isMobile;
                  const isVisible = isCenter || isNeighbor;

                  let tx = 0;
                  let scale = 1;
                  let opacity = 1;
                  let filter = "blur(0px) brightness(1)";
                  let zIndex = 30;

                  if (isNeighbor) {
                    tx = offset * neighborOffsetX;
                    scale = sideScale;
                    opacity = 0.58;
                    filter = "blur(2px) brightness(0.8)";
                    zIndex = 20;
                  } else if (!isCenter) {
                    const sign = offset === 0 ? 1 : Math.sign(offset);
                    tx = sign * (isMobile ? cardWidth + 40 : neighborOffsetX * 1.45);
                    scale = isMobile ? 0.92 : 0.72;
                    opacity = 0;
                    filter = "blur(4px) brightness(0.6)";
                    zIndex = 10;
                  }

                  return (
                    <div
                      key={ep.id}
                      aria-hidden={!isVisible}
                      style={{
                        width: `${cardWidth}px`,
                        height: `${cardHeight}px`,
                        transform: `translate3d(${tx}px, 0, 0) scale(${scale})`,
                        opacity,
                        filter,
                        zIndex,
                        pointerEvents: isVisible ? "auto" : "none",
                        transitionDuration: reducedMotion ? "150ms" : "560ms",
                      }}
                      className="absolute flex items-center justify-center transition-all ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (isCenter) {
                            handleLaunchEpisode(idx);
                          } else {
                            selectEpisodeIndex(idx);
                          }
                        }}
                        aria-label={
                          isCenter
                            ? `Play ${ep.numberLabel}: ${ep.title}`
                            : `Focus ${ep.numberLabel}: ${ep.title}`
                        }
                        style={{
                          boxShadow: isCenter
                            ? "0 28px 75px rgba(0, 0, 0, 0.9), 0 0 55px -12px rgba(229, 9, 20, 0.2)"
                            : "0 18px 45px rgba(0, 0, 0, 0.75)",
                        }}
                        className={`group relative h-full w-full overflow-hidden rounded-[10px] border bg-[#111114] text-left transition-all duration-300 focus:outline-none ${
                          isCenter
                            ? "border-white/20 hover:border-white/30"
                            : "border-white/[0.08] hover:opacity-90"
                        }`}
                      >
                        {thumb.src ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={thumb.src}
                            alt={`${ep.numberLabel} — ${ep.title}`}
                            className={`h-full w-full object-cover object-center transition-transform duration-700 ease-out ${
                              isCenter ? "group-hover:scale-[1.035]" : ""
                            }`}
                          />
                        ) : null}

                        {/* Subtle Bottom Vignette & Edge Specular Highlight */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent"
                        />

                        {/* Restrained Centered Play Cue on Hover (Active Episode Only) */}
                        {isCenter && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100"
                          >
                            <span className="flex h-14 w-14 scale-90 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white shadow-2xl backdrop-blur-md transition-transform duration-300 group-hover:scale-100">
                              <Play className="ml-0.5 h-5 w-5 fill-white" />
                            </span>
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })}

                {/* Smooth Outer Side Masks into #080808 */}
                {!isMobile && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 z-30 w-16 bg-gradient-to-r from-[#080808] via-[#080808]/65 to-transparent md:w-28 lg:w-36"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 z-30 w-16 bg-gradient-to-l from-[#080808] via-[#080808]/65 to-transparent md:w-28 lg:w-36"
                    />
                  </>
                )}
              </div>

              {/* Carousel Edge Controls (Desktop & Tablet — outside the active artwork) */}
              <button
                type="button"
                onClick={() => stepEpisode(-1)}
                aria-label="Previous episode"
                className="hidden sm:flex absolute top-1/2 left-2 z-40 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white/85 shadow-xl backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-white/40 hover:bg-black/85 hover:text-white lg:left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => stepEpisode(1)}
                aria-label="Next episode"
                className="hidden sm:flex absolute top-1/2 right-2 z-40 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white/85 shadow-xl backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-white/40 hover:bg-black/85 hover:text-white lg:right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* 4. FEATURED EPISODE INFORMATION */}
            <div className="mx-auto mt-4 max-w-[680px] text-center sm:mt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEpisode.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase">
                    <span className="font-semibold text-[#E50914]">
                      {formattedIndex}
                    </span>
                    <span className="text-white/25">·</span>
                    <span className="text-white/55">SEASON 1</span>
                    <span className="text-white/25">·</span>
                    <span className="text-white/55">
                      {activeEpisode.durationLabel}
                    </span>
                    {activeEpisode.isOngoing && (
                      <>
                        <span className="text-white/25">·</span>
                        <span className="text-emerald-400/90">IN PROGRESS</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-2xl leading-tight tracking-[0.08em] text-white uppercase sm:text-3xl">
                    {activeEpisode.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-1 text-sm text-[#A0A0A0] sm:text-[15px]">
                    {activeEpisode.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* 5. PROGRESS INDICATOR + MOBILE NON-OVERLAPPING CONTROLS */}
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => stepEpisode(-1)}
                aria-label="Previous episode"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition hover:border-white/35 hover:text-white sm:hidden"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div
                role="tablist"
                aria-label="Episode progress"
                className="flex items-center gap-2"
              >
                {EPISODES_ORDER.map((epId, idx) => {
                  const active = idx === activeIdx;
                  const ep = EPISODES_DATA[epId];
                  return (
                    <button
                      key={epId}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Select ${ep.numberLabel}: ${ep.title}`}
                      onClick={() => selectEpisodeIndex(idx)}
                      className={`h-[3px] rounded-full transition-all duration-300 ${
                        active
                          ? "w-8 bg-[#E50914] shadow-[0_0_10px_rgba(229,9,20,0.5)]"
                          : "w-2.5 bg-white/20 hover:bg-white/45"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => stepEpisode(1)}
                aria-label="Next episode"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition hover:border-white/35 hover:text-white sm:hidden"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
