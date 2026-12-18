"use client";

import React, {
  useCallback,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CurvedCarousel3DProps {
  children: React.ReactNode;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  onCenterClick?: (index: number) => void;
  visibleNeighbors?: 1 | 2;
  ariaLabel?: string;
  className?: string;
}

type BreakpointMode = "mobile" | "tablet" | "desktop";

function getSignedCircularOffset(index: number, active: number, total: number) {
  let offset = index - active;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

function subscribeBreakpoint(cb: () => void) {
  window.addEventListener("resize", cb, { passive: true });
  return () => window.removeEventListener("resize", cb);
}

function getBreakpointSnapshot(): BreakpointMode {
  const w = window.innerWidth;
  if (w < 640) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

function getBreakpointServerSnapshot(): BreakpointMode {
  return "desktop";
}

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export function CurvedCarousel3D({
  children,
  activeIndex: controlledIndex,
  onActiveIndexChange,
  onCenterClick,
  visibleNeighbors = 1,
  ariaLabel = "3D Curved Carousel",
  className = "",
}: CurvedCarousel3DProps) {
  const items = useMemo(() => React.Children.toArray(children), [children]);
  const total = items.length;

  const [internalIndex, setInternalIndex] = useState(0);
  const activeIndex = controlledIndex ?? internalIndex;

  const bp = useSyncExternalStore(
    subscribeBreakpoint,
    getBreakpointSnapshot,
    getBreakpointServerSnapshot
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const setActive = useCallback(
    (next: number) => {
      if (total === 0) return;
      const wrapped = ((next % total) + total) % total;
      if (controlledIndex === undefined) {
        setInternalIndex(wrapped);
      }
      onActiveIndexChange?.(wrapped);
    },
    [total, controlledIndex, onActiveIndexChange]
  );

  const goPrev = useCallback(
    () => setActive(activeIndex - 1),
    [activeIndex, setActive]
  );
  const goNext = useCallback(
    () => setActive(activeIndex + 1),
    [activeIndex, setActive]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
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
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  // Responsive 3D arc geometry — 3 large panels in a row (-1, 0, +1) by default
  const arcConfig = useMemo(() => {
    if (bp === "mobile") {
      return {
        perspective: 950,
        stageHeight: 245,
        x1: 195,
        x2: 330,
        z1: -95,
        z2: -220,
        rot1: reducedMotion ? 0 : 18,
        rot2: reducedMotion ? 0 : 30,
        scale0: 1.0,
        scale1: 0.9,
        scale2: 0.72,
      };
    }
    if (bp === "tablet") {
      return {
        perspective: 1200,
        stageHeight: 330,
        x1: 295,
        x2: 470,
        z1: -120,
        z2: -260,
        rot1: reducedMotion ? 0 : 22,
        rot2: reducedMotion ? 0 : 36,
        scale0: 1.0,
        scale1: 0.92,
        scale2: 0.74,
      };
    }
    return {
      perspective: 1450,
      stageHeight: 410,
      x1: 405,
      x2: 640,
      z1: -140,
      z2: -310,
      rot1: reducedMotion ? 0 : 24,
      rot2: reducedMotion ? 0 : 38,
      scale0: 1.0,
      scale1: 0.94,
      scale2: 0.76,
    };
  }, [bp, reducedMotion]);

  if (total === 0) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`relative w-full select-none focus:outline-none ${className}`}
    >
      {/* 3D Perspective Arc Stage */}
      <div
        className="relative mx-auto flex w-full items-center justify-center overflow-hidden"
        style={{
          height: `${arcConfig.stageHeight}px`,
          perspective: `${arcConfig.perspective}px`,
          perspectiveOrigin: "50% 50%",
        }}
      >
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {items.map((child, idx) => {
            const offset = getSignedCircularOffset(idx, activeIndex, total);
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const isVisible = abs <= visibleNeighbors;

            let tx = 0;
            let tz = 40;
            let ry = 0;
            let scale = arcConfig.scale0;
            let opacity = 1;
            let brightness = 1;
            let zIndex = 30;

            if (abs === 1) {
              tx = offset * arcConfig.x1;
              tz = arcConfig.z1;
              ry = -offset * arcConfig.rot1;
              scale = arcConfig.scale1;
              opacity = 0.95;
              brightness = 0.36;
              zIndex = 20;
            } else if (abs === 2 && visibleNeighbors >= 2) {
              tx = Math.sign(offset) * arcConfig.x2;
              tz = arcConfig.z2;
              ry = -Math.sign(offset) * arcConfig.rot2;
              scale = arcConfig.scale2;
              opacity = 0.6;
              brightness = 0.25;
              zIndex = 10;
            } else if (abs > visibleNeighbors) {
              tx = Math.sign(offset) * (arcConfig.x1 + 220);
              tz = arcConfig.z2 - 120;
              ry = -Math.sign(offset) * (arcConfig.rot2 + 8);
              scale = 0.68;
              opacity = 0;
              brightness = 0.2;
              zIndex = 0;
            }

            return (
              <div
                key={idx}
                aria-hidden={!isVisible}
                onClickCapture={(e) => {
                  if (!isCenter) {
                    e.preventDefault();
                    e.stopPropagation();
                    setActive(idx);
                  } else {
                    onCenterClick?.(idx);
                  }
                }}
                style={{
                  transform: `translate3d(${tx}px, 0px, ${tz}px) rotateY(${ry}deg) scale(${scale})`,
                  opacity,
                  filter: `brightness(${brightness})`,
                  zIndex,
                  pointerEvents: isVisible ? "auto" : "none",
                  transitionDuration: reducedMotion ? "150ms" : "540ms",
                }}
                className="absolute flex cursor-pointer items-center justify-center transition-all ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <div className={isCenter ? "" : "pointer-events-none"}>
                  {child}
                </div>
              </div>
            );
          })}
        </div>

        {/* Left & Right Smooth Outer Edge Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-30 w-16 bg-gradient-to-r from-[#080808] via-[#080808]/60 to-transparent sm:w-32 lg:w-44"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-30 w-16 bg-gradient-to-l from-[#080808] via-[#080808]/60 to-transparent sm:w-32 lg:w-44"
        />

        {/* Left & Right Curved Navigation Controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous episode in 3D carousel"
          className="absolute top-1/2 left-2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white/85 shadow-lg backdrop-blur-md transition hover:scale-105 hover:border-white/40 hover:text-white sm:left-5 sm:h-11 sm:w-11"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next episode in 3D carousel"
          className="absolute top-1/2 right-2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white/85 shadow-lg backdrop-blur-md transition hover:scale-105 hover:border-white/40 hover:text-white sm:right-5 sm:h-11 sm:w-11"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Minimal Pagination Dots */}
      <div className="mt-3 flex items-center justify-center">
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Episode selector"
        >
          {items.map((_, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Focus item ${idx + 1}`}
                onClick={() => setActive(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active
                    ? "w-6 bg-white/90"
                    : "w-1.5 bg-white/20 hover:bg-white/45"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
