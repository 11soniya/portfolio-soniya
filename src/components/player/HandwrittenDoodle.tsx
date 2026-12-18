"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export type DoodleKind =
  | "arrow-right"
  | "arrow-curve"
  | "star"
  | "circle"
  | "rocket"
  | "underline"
  | "spark";

interface HandwrittenDoodleProps {
  text: string;
  kind?: DoodleKind;
  color?: string;
  className?: string;
  delay?: number;
  rotateDeg?: number;
  onClick?: () => void;
  highlighted?: boolean;
}

const DOODLE_PATHS: Record<DoodleKind, { d: string; viewBox: string }> = {
  "arrow-right": {
    viewBox: "0 0 110 40",
    d: "M6,22 C32,18 65,20 96,20 M80,9 C88,15 95,18 99,20 C93,23 86,28 80,33",
  },
  "arrow-curve": {
    viewBox: "0 0 100 80",
    d: "M12,68 C22,30 52,16 88,22 M74,10 L90,22 L76,34",
  },
  star: {
    viewBox: "0 0 60 60",
    d: "M30,5 L36,22 L54,23 L40,34 L45,52 L30,41 L15,52 L20,34 L6,23 L24,22 Z",
  },
  circle: {
    viewBox: "0 0 160 70",
    d: "M24,38 C16,16 64,6 108,12 C148,17 154,48 118,58 C78,68 18,58 22,34",
  },
  rocket: {
    viewBox: "0 0 70 70",
    d: "M35,8 C45,18 48,34 44,48 L26,48 C22,34 25,18 35,8 Z M26,38 L15,48 L25,48 M44,38 L55,48 L45,48 M35,52 L31,63 M35,52 L39,63",
  },
  underline: {
    viewBox: "0 0 180 24",
    d: "M6,15 C52,9 118,18 174,10",
  },
  spark: {
    viewBox: "0 0 60 60",
    d: "M30,6 L30,20 M30,40 L30,54 M6,30 L20,30 M40,30 L54,30 M14,14 L22,22 M38,38 L46,46 M46,14 L38,22 M22,38 L14,46",
  },
};

export function HandwrittenDoodle({
  text,
  kind = "underline",
  color = "#FBBF24",
  className = "",
  delay = 0,
  rotateDeg = -3,
  onClick,
  highlighted = false,
}: HandwrittenDoodleProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        rootRef.current,
        { opacity: 0, scale: 0.78, y: 12 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.55,
          delay,
          ease: "back.out(1.7)",
        }
      );

      if (pathRef.current) {
        const len = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          duration: 0.9,
          delay: delay + 0.12,
          ease: "power2.out",
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [delay]);

  const shape = DOODLE_PATHS[kind];

  return (
    <div
      ref={rootRef}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`select-none ${onClick ? "cursor-pointer transition-transform hover:scale-110" : ""} ${className}`}
      style={{ transform: `rotate(${rotateDeg}deg)` }}
    >
      <div
        className={`relative inline-flex flex-col items-center rounded-lg px-2 py-1 ${
          highlighted ? "bg-white/10 ring-1 ring-white/40" : ""
        }`}
      >
        <span
          className="font-hand text-xl font-bold leading-tight tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-2xl md:text-3xl"
          style={{ color }}
        >
          {text}
        </span>
        <svg
          viewBox={shape.viewBox}
          className="mt-0.5 h-6 w-24 overflow-visible sm:h-7 sm:w-28"
          fill="none"
        >
          <path
            ref={pathRef}
            d={shape.d}
            stroke={color}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
