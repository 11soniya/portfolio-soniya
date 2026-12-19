"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { motion } from "framer-motion";
import {
  JOURNEY_EXPERIENCES,
  JourneyEventItem,
} from "@/data/journeyRollData";
import { useAudioEngine } from "@/hooks/useAudioEngine";
import { EventDetailCard } from "./EventDetailCard";
import { AnimeEventEyes, AnimeShotType } from "./AnimeEventEyes";

interface EpisodesSectionProps {
  sectionRef: React.RefObject<HTMLDivElement | null>;
}

type Breakpoint = "mobile" | "tablet" | "desktop";

const SPROCKETS_PER_FRAME = 6;
const SPROCKET_SLOTS = Array.from({ length: SPROCKETS_PER_FRAME }, (_, i) => i);

function subscribeBreakpoint(cb: () => void) {
  window.addEventListener("resize", cb, { passive: true });
  return () => window.removeEventListener("resize", cb);
}

function getBreakpointSnapshot(): Breakpoint {
  const w = window.innerWidth;
  if (w < 640) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

function getBreakpointServerSnapshot(): Breakpoint {
  return "desktop";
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

function MonochromeSprocketBand() {
  return (
    <div
      aria-hidden="true"
      className="flex h-[20px] w-full items-center justify-around bg-[#18181b] px-1 sm:h-[22px]"
    >
      {SPROCKET_SLOTS.map((slot) => (
        <span
          key={slot}
          className="h-[9.5px] w-[12px] rounded-[1.5px] border border-zinc-500/40 bg-[#e4e4e7] shadow-[inset_0_1px_2px_rgba(0,0,0,0.45)] sm:h-[11px] sm:w-[15px]"
        />
      ))}
    </div>
  );
}

interface MonochromeFilmFrameProps {
  src: string | null | undefined;
  alt: string;
  eventId: string;
  shotType: AnimeShotType;
  paused: boolean;
  reducedMotion: boolean;
}

function MonochromeFilmFrame({
  src,
  alt,
  eventId,
  shotType,
  paused,
  reducedMotion,
}: MonochromeFilmFrameProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src) && failedSrc !== src;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#101012] ring-1 ring-white/20">
      {showImage && src ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={src}
          alt={alt}
          onError={() => setFailedSrc(src)}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <AnimeEventEyes
          eventId={eventId}
          variant={shotType}
          paused={paused}
          reducedMotion={reducedMotion}
        />
      )}
    </div>
  );
}

const FILM_SHOT_SEQUENCE: AnimeShotType[] = [
  "extreme-eye-hair",
  "side-profile",
  "direct-gaze",
  "partial-eye-crop",
  "smile-soft",
  "emotional-down",
  "dynamic-wind",
];

interface StripFrameSlot {
  key: string;
  index: number;
  item: JourneyEventItem;
  shotType: AnimeShotType;
  frameCode: string;
}

interface ConcaveFilmCarouselRowProps {
  label: string;
  items: JourneyEventItem[];
  direction: "rtl" | "ltr";
  speedPxPerSec: number;
  overlayOpen: boolean;
  breakpoint: Breakpoint;
  reducedMotion: boolean;
  onSelect: (item: JourneyEventItem) => void;
}

function ConcaveFilmCarouselRow({
  label,
  items,
  direction,
  speedPxPerSec,
  overlayOpen,
  breakpoint,
  reducedMotion,
  onSelect,
}: ConcaveFilmCarouselRowProps) {
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  const [rowHovered, setRowHovered] = useState(false);

  const frameRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrollPxRef = useRef(0);
  const pausedRef = useRef(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const isTouchingRef = useRef(false);

  useEffect(() => {
    pausedRef.current = rowHovered || overlayOpen || isTouchingRef.current;
  }, [rowHovered, overlayOpen]);

  // 7 distinct connected frames — strictly one frame per event
  const slots: StripFrameSlot[] = useMemo(() => {
    return items.map((item, i) => ({
      key: item.id,
      index: i,
      item,
      shotType: FILM_SHOT_SEQUENCE[i % FILM_SHOT_SEQUENCE.length],
      frameCode: `${String(i + 1).padStart(2, "0")}A`,
    }));
  }, [items]);

  const geometry = useMemo(() => {
    if (breakpoint === "mobile") {
      return {
        frameWidth: 172,
        stripHeight: 204,
        photoHeight: 108,
        radius: 740,
        zBase: 12,
        perspective: 720,
        maxAngleDeg: 27,
      };
    }
    if (breakpoint === "tablet") {
      return {
        frameWidth: 212,
        stripHeight: 236,
        photoHeight: 130,
        radius: 1140,
        zBase: 12,
        perspective: 950,
        maxAngleDeg: 27,
      };
    }
    return {
      frameWidth: 244,
      stripHeight: 264,
      photoHeight: 150,
      radius: 1360,
      zBase: 12,
      perspective: 1100,
      maxAngleDeg: 27,
    };
  }, [breakpoint]);

  const totalLoopPx = slots.length * geometry.frameWidth;

  const positionFramesOnConcaveArc = useCallback(
    (scrollPx: number) => {
      const { frameWidth, radius, zBase, maxAngleDeg } = geometry;
      const halfLoop = totalLoopPx / 2;

      for (let i = 0; i < slots.length; i++) {
        const el = frameRefs.current[i];
        if (!el) continue;

        let s =
          (((i * frameWidth + scrollPx) % totalLoopPx) + totalLoopPx) %
          totalLoopPx;
        if (s > halfLoop) s -= totalLoopPx;

        const thetaRad = s / radius;
        const thetaDeg = (thetaRad * 180) / Math.PI;
        const absDeg = Math.abs(thetaDeg);

        if (absDeg > maxAngleDeg + 4) {
          el.style.visibility = "hidden";
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          continue;
        }

        // Keep all visible frames strictly in positive Z (> 0) so browser 3D hit-testing always clicks cleanly
        const tx = radius * Math.sin(thetaRad);
        const tz = zBase + radius * (1 - Math.cos(thetaRad));
        const ry = -thetaDeg;

        const fadeStart = maxAngleDeg - 2;
        const alpha =
          absDeg <= fadeStart
            ? 1
            : Math.max(0, 1 - (absDeg - fadeStart) / 6);

        el.style.visibility = "visible";
        el.style.opacity = alpha.toFixed(3);
        el.style.pointerEvents = !overlayOpen && alpha > 0.15 ? "auto" : "none";
        el.style.transform = `translate(-50%, -50%) translate3d(${tx.toFixed(
          2
        )}px, 0px, ${tz.toFixed(2)}px) rotateY(${ry.toFixed(3)}deg)`;
      }
    },
    [geometry, overlayOpen, slots.length, totalLoopPx]
  );

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let prevNow = performance.now();
    const dirSign = direction === "rtl" ? -1 : 1;
    let currentSpeed = pausedRef.current ? 0 : speedPxPerSec;

    positionFramesOnConcaveArc(scrollPxRef.current);

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - prevNow) / 1000));
      prevNow = now;

      const targetSpeed = pausedRef.current ? 0 : speedPxPerSec;
      currentSpeed += (targetSpeed - currentSpeed) * (1 - Math.exp(-12 * dt));

      if (currentSpeed > 0.1) {
        scrollPxRef.current =
          (scrollPxRef.current + dirSign * currentSpeed * dt + totalLoopPx) %
          totalLoopPx;
      }

      positionFramesOnConcaveArc(scrollPxRef.current);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    direction,
    speedPxPerSec,
    totalLoopPx,
    reducedMotion,
    positionFramesOnConcaveArc,
  ]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (reducedMotion || overlayOpen) return;
    isTouchingRef.current = true;
    pausedRef.current = true;
    touchStart.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (reducedMotion || overlayOpen || !touchStart.current) return;
    const dx = e.touches[0].clientX - touchStart.current.x;
    const dy = e.touches[0].clientY - touchStart.current.y;
    if (Math.abs(dx) > Math.abs(dy)) {
      touchStart.current.x = e.touches[0].clientX;
      touchStart.current.y = e.touches[0].clientY;
      scrollPxRef.current =
        (scrollPxRef.current + dx + totalLoopPx) % totalLoopPx;
      positionFramesOnConcaveArc(scrollPxRef.current);
    }
  };

  const handleTouchEnd = () => {
    touchStart.current = null;
    isTouchingRef.current = false;
    pausedRef.current = rowHovered || overlayOpen;
  };

  return (
    <div
      className="relative"
      style={{ pointerEvents: overlayOpen ? "none" : "auto" }}
    >
      {/* Understated Label */}
      <div className="mx-auto mb-3 flex max-w-[1400px] items-center gap-3 px-5 sm:px-10">
        <span className="h-[1px] w-5 bg-white/45" />
        <h3 className="font-mono text-[11px] tracking-[0.28em] text-white/65 uppercase">
          {label}
        </h3>
      </div>

      {reducedMotion ? (
        <div className="relative mx-auto w-full max-w-[1400px] overflow-x-auto px-5 py-3 sm:px-10">
          <div className="inline-flex border-y border-white/25 bg-[#18181b]">
            {slots.map((slot) => {
              const imgSrc = slot.item.photoUrl;

              return (
                <button
                  key={slot.key}
                  type="button"
                  onClick={() => onSelect(slot.item)}
                  style={{ width: `${geometry.frameWidth}px` }}
                  className="group relative flex shrink-0 flex-col border-r-[3px] border-[#18181b] bg-[#18181b] text-left focus:outline-none"
                >
                  <MonochromeSprocketBand />
                  <div className="flex items-center justify-between px-2.5 pb-1 font-mono text-[8px] tracking-[0.2em] text-zinc-400 uppercase">
                    <span>35MM · {slot.frameCode}</span>
                    <span>{slot.item.chapterTag}</span>
                  </div>
                  <div
                    className="w-full px-[3px]"
                    style={{ height: `${geometry.photoHeight}px` }}
                  >
                    <MonochromeFilmFrame
                      src={imgSrc}
                      alt={slot.item.eventName}
                      eventId={slot.item.id}
                      shotType={slot.shotType}
                      paused={overlayOpen}
                      reducedMotion={reducedMotion}
                    />
                  </div>
                  <div className="flex h-[46px] flex-col justify-center px-2.5 sm:h-[50px]">
                    <span className="truncate font-display text-base leading-none tracking-[0.05em] text-white sm:text-[18px]">
                      {slot.item.title}
                    </span>
                    <span className="mt-1 truncate font-mono text-[8.5px] tracking-[0.12em] text-zinc-400 uppercase">
                      {slot.item.subtitle}
                    </span>
                  </div>
                  <MonochromeSprocketBand />
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          className="relative mx-auto w-full max-w-[1440px] overflow-x-clip py-2 select-none"
          onMouseEnter={() => setRowHovered(true)}
          onMouseLeave={() => {
            setRowHovered(false);
            setHoveredItemId(null);
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-30 w-10 bg-gradient-to-r from-[#080808] to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-30 w-10 bg-gradient-to-l from-[#080808] to-transparent sm:w-20"
          />

          <div
            className="pointer-events-none relative mx-auto flex w-full items-center justify-center"
            style={{
              height: `${geometry.stripHeight + 52}px`,
              perspective: `${geometry.perspective}px`,
              perspectiveOrigin: "50% 50%",
            }}
          >
            <div
              className="pointer-events-none relative h-full w-full"
              style={{ transformStyle: "preserve-3d" }}
            >
              {slots.map((slot, idx) => {
                const isItemActive = hoveredItemId === slot.item.id;
                const imgSrc = slot.item.photoUrl;

                return (
                  <button
                    key={slot.key}
                    ref={(el) => {
                      frameRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => onSelect(slot.item)}
                    onMouseEnter={() => setHoveredItemId(slot.item.id)}
                    onMouseLeave={() => setHoveredItemId(null)}
                    aria-label={`Open event details: ${slot.item.eventName}`}
                    style={{
                      width: `${geometry.frameWidth + 1.5}px`,
                      height: `${geometry.stripHeight}px`,
                      left: "50%",
                      top: "50%",
                      opacity: 0,
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                    className="group absolute flex cursor-pointer flex-col justify-between bg-[#18181b] text-left focus:outline-none"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/30"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-white/25"
                    />

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[2px] bg-[#0b0b0d]"
                    />

                    {isItemActive && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10 bg-white/[0.06]"
                      />
                    )}

                    <MonochromeSprocketBand />

                    <div className="flex items-center justify-between px-2.5 pb-1 font-mono text-[7.5px] tracking-[0.2em] text-zinc-400 uppercase sm:px-3 sm:text-[8px]">
                      <span>35MM · {slot.frameCode}</span>
                      <span className="text-zinc-200">
                        {slot.item.chapterTag}
                      </span>
                    </div>

                    <div
                      className="w-full px-[3px]"
                      style={{ height: `${geometry.photoHeight}px` }}
                    >
                      <MonochromeFilmFrame
                        src={imgSrc}
                        alt={slot.item.photoAlt ?? slot.item.eventName}
                        eventId={slot.item.id}
                        shotType={slot.shotType}
                        paused={overlayOpen}
                        reducedMotion={reducedMotion}
                      />
                    </div>

                    <div className="flex h-[46px] flex-col justify-center px-2.5 sm:h-[52px] sm:px-3">
                      <h4
                        className={`truncate font-display text-[16px] leading-none tracking-[0.05em] transition-colors sm:text-[18.5px] ${
                          isItemActive ? "text-white" : "text-zinc-100"
                        }`}
                      >
                        {slot.item.title}
                      </h4>
                      <p
                        className={`mt-1 truncate font-mono text-[8px] tracking-[0.12em] uppercase transition-colors sm:text-[9px] ${
                          isItemActive ? "text-zinc-200" : "text-zinc-400"
                        }`}
                      >
                        {slot.item.subtitle}
                      </p>
                    </div>

                    <MonochromeSprocketBand />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function EpisodesSection({ sectionRef }: EpisodesSectionProps) {
  const [selectedEvent, setSelectedEvent] = useState<JourneyEventItem | null>(
    null
  );
  const { playSfx } = useAudioEngine();

  const breakpoint = useSyncExternalStore(
    subscribeBreakpoint,
    getBreakpointSnapshot,
    getBreakpointServerSnapshot
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const handleOpenEvent = (item: JourneyEventItem) => {
    setSelectedEvent(item);
    playSfx("click");
  };

  return (
    <section
      id="episodes"
      ref={sectionRef}
      className="relative z-10 w-full scroll-mt-20 overflow-x-clip bg-[#080808] pt-16 pb-24 sm:pt-24 sm:pb-32"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {/* TOP HEADER */}
        <div className="mx-auto mb-10 max-w-[1400px] px-5 sm:mb-14 sm:px-10">
          <h2 className="font-display text-4xl leading-none tracking-[0.08em] text-white sm:text-5xl">
            THE JOURNEY
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
            Every competition, every experiment, every project — a part of the
            story.
          </p>
        </div>

        {/* EXPERIENCES CONTINUOUS CONCAVE FILM ROLL */}
        <ConcaveFilmCarouselRow
          label="EXPERIENCES"
          items={JOURNEY_EXPERIENCES}
          direction="rtl"
          speedPxPerSec={160}
          overlayOpen={Boolean(selectedEvent)}
          breakpoint={breakpoint}
          reducedMotion={reducedMotion}
          onSelect={handleOpenEvent}
        />
      </motion.div>

      {/* EVENT CLICK INTERACTION — PREMIUM STEPPED EVENT DETAIL CARD */}
      <EventDetailCard
        event={selectedEvent}
        reducedMotion={reducedMotion}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
}
