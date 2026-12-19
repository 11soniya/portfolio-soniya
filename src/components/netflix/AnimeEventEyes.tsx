"use client";

import React, { useEffect, useId, useRef } from "react";

export interface AnimeGazeState {
  x: number; // -1 to 1
  y: number; // -1 to 1
  hovering: boolean;
}

export type AnimeShotType =
  | "full"
  | "extreme-eye-hair"
  | "extreme-eye-right"
  | "side-profile"
  | "side-profile-left"
  | "emotional-down"
  | "direct-gaze"
  | "smile-soft"
  | "dynamic-wind"
  | "partial-eye-crop"
  | "wider-portrait";

interface AnimeEventEyesProps {
  eventId: string;
  variant?: AnimeShotType;
  gazeRef?: React.MutableRefObject<AnimeGazeState>;
  paused?: boolean;
  reducedMotion: boolean;
}

type EventPresetId =
  | "exp-iit-ropar"
  | "exp-cognitia"
  | "exp-nit-kurukshetra"
  | "exp-paranox-rishihood"
  | "exp-rexia-starhacks"
  | "exp-techspan-prompt"
  | "exp-neo-colab";

interface AnimeCharacterSpec {
  solidBg: string;
  irisDeep: string;
  irisMid: string;
  irisBright: string;
  irisGlowRim: string;
  pupilColor: string;
  hairHighlight: string;
  lipColor: string;
  blushTint: string;
  collarColor: string;
  upperLidDrop: number;
  lowerLidLift: number;
  browYOffset: number;
  browAngleDeg: number;
  baseGazeX: number;
  baseGazeY: number;
  mouthSmileCurve: number;
  blinkSec: number;
  phaseDelaySec: number;
}

const SKIN_BASE = "#F7DFD4";
const SKIN_SHADOW_WARM = "#DFB3A4";
const SKIN_SHADOW_DEEP = "#BA867E";
const INK_DARK = "#171219";
const HAIR_MAIN = "#121017";
const HAIR_DEEP = "#09080D";

const CHARACTER_SPECS: Record<EventPresetId, AnimeCharacterSpec> = {
  "exp-iit-ropar": {
    solidBg: "#6E1A26",
    irisDeep: "#5B0A14",
    irisMid: "#DC2626",
    irisBright: "#FB923C",
    irisGlowRim: "#FEF08A",
    pupilColor: "#190407",
    hairHighlight: "#FB923C",
    lipColor: "#D97B7C",
    blushTint: "#F48A8A",
    collarColor: "#261217",
    upperLidDrop: 1.0,
    lowerLidLift: 0.8,
    browYOffset: 1,
    browAngleDeg: 5.5,
    baseGazeX: 0,
    baseGazeY: 0,
    mouthSmileCurve: 0.5,
    blinkSec: 5.6,
    phaseDelaySec: -0.8,
  },
  "exp-cognitia": {
    solidBg: "#153680",
    irisDeep: "#1E1B4B",
    irisMid: "#2563EB",
    irisBright: "#38BDF8",
    irisGlowRim: "#E0F2FE",
    pupilColor: "#090E29",
    hairHighlight: "#60A5FA",
    lipColor: "#E0888D",
    blushTint: "#F497A0",
    collarColor: "#111A36",
    upperLidDrop: -1.6,
    lowerLidLift: 1.4,
    browYOffset: -2.5,
    browAngleDeg: -4,
    baseGazeX: 1.4,
    baseGazeY: -0.6,
    mouthSmileCurve: 2.2,
    blinkSec: 4.9,
    phaseDelaySec: -2.1,
  },
  "exp-nit-kurukshetra": {
    solidBg: "#0D473A",
    irisDeep: "#064E3B",
    irisMid: "#10B981",
    irisBright: "#A3E635",
    irisGlowRim: "#F7FEE7",
    pupilColor: "#031D15",
    hairHighlight: "#34D399",
    lipColor: "#DA8382",
    blushTint: "#E5988B",
    collarColor: "#0A241E",
    upperLidDrop: 1.6,
    lowerLidLift: 1.0,
    browYOffset: 0.5,
    browAngleDeg: 2.5,
    baseGazeX: 0,
    baseGazeY: 0,
    mouthSmileCurve: 1.8,
    blinkSec: 6.3,
    phaseDelaySec: -3.7,
  },
  "exp-paranox-rishihood": {
    solidBg: "#4F1524",
    irisDeep: "#4C0519",
    irisMid: "#E11D48",
    irisBright: "#F43F5E",
    irisGlowRim: "#FFE4E6",
    pupilColor: "#170308",
    hairHighlight: "#FB7185",
    lipColor: "#CE727B",
    blushTint: "#E27D89",
    collarColor: "#210B12",
    upperLidDrop: 2.4,
    lowerLidLift: 1.6,
    browYOffset: 3,
    browAngleDeg: 8,
    baseGazeX: 0,
    baseGazeY: 0.4,
    mouthSmileCurve: -0.4,
    blinkSec: 6.8,
    phaseDelaySec: -1.6,
  },
  "exp-rexia-starhacks": {
    solidBg: "#3F1B54",
    irisDeep: "#4A044E",
    irisMid: "#C026D3",
    irisBright: "#FB7185",
    irisGlowRim: "#FCE7F3",
    pupilColor: "#1D0529",
    hairHighlight: "#E879F9",
    lipColor: "#E58796",
    blushTint: "#F48FB1",
    collarColor: "#1C0D26",
    upperLidDrop: -2.0,
    lowerLidLift: 1.8,
    browYOffset: -3.5,
    browAngleDeg: -5,
    baseGazeX: 0,
    baseGazeY: -0.4,
    mouthSmileCurve: 2.8,
    blinkSec: 5.2,
    phaseDelaySec: -4.2,
  },
  "exp-techspan-prompt": {
    solidBg: "#152242",
    irisDeep: "#78350F",
    irisMid: "#D97706",
    irisBright: "#FACC15",
    irisGlowRim: "#FEF9C3",
    pupilColor: "#1C0D03",
    hairHighlight: "#FBBF24",
    lipColor: "#DD8584",
    blushTint: "#EB9B93",
    collarColor: "#0F162B",
    upperLidDrop: 0.4,
    lowerLidLift: 0.6,
    browYOffset: -1,
    browAngleDeg: -2,
    baseGazeX: -2.4,
    baseGazeY: -1.0,
    mouthSmileCurve: 1.4,
    blinkSec: 6.0,
    phaseDelaySec: -2.9,
  },
  "exp-neo-colab": {
    solidBg: "#102338",
    irisDeep: "#1E3A8A",
    irisMid: "#0284C7",
    irisBright: "#7DD3FC",
    irisGlowRim: "#F0F9FF",
    pupilColor: "#06152B",
    hairHighlight: "#38BDF8",
    lipColor: "#D47F88",
    blushTint: "#DF8B99",
    collarColor: "#0A1524",
    upperLidDrop: 1.4,
    lowerLidLift: 1.0,
    browYOffset: 1.2,
    browAngleDeg: 3.5,
    baseGazeX: 0,
    baseGazeY: 0,
    mouthSmileCurve: 0.4,
    blinkSec: 5.8,
    phaseDelaySec: -5.1,
  },
};

export function AnimeEventEyes({
  eventId,
  variant = "full",
  gazeRef,
  paused = false,
  reducedMotion,
}: AnimeEventEyesProps) {
  const reactId = useId();
  const uid = reactId.replace(/[^a-zA-Z0-9_-]/g, "");
  const spec =
    CHARACTER_SPECS[eventId as EventPresetId] ??
    CHARACTER_SPECS["exp-iit-ropar"];

  const leftHoverGazeRef = useRef<SVGGElement | null>(null);
  const rightHoverGazeRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !gazeRef) return;

    let rafId = 0;
    let curX = 0;
    let curY = 0;
    let prevNow = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - prevNow) / 1000));
      prevNow = now;

      const targetX = gazeRef.current.hovering ? gazeRef.current.x * 4.2 : 0;
      const targetY = gazeRef.current.hovering ? gazeRef.current.y * 2.4 : 0;
      const smooth = 1 - Math.exp(-9 * dt);
      curX += (targetX - curX) * smooth;
      curY += (targetY - curY) * smooth;

      if (leftHoverGazeRef.current) {
        leftHoverGazeRef.current.setAttribute(
          "transform",
          `translate(${curX.toFixed(2)}, ${curY.toFixed(2)})`
        );
      }
      if (rightHoverGazeRef.current) {
        rightHoverGazeRef.current.setAttribute(
          "transform",
          `translate(${curX.toFixed(2)}, ${curY.toFixed(2)})`
        );
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [gazeRef, reducedMotion]);

  const animPlayState = paused || reducedMotion ? "paused" : "running";
  const blinkTiming = `${spec.blinkSec}s ease-in-out ${spec.phaseDelaySec}s infinite`;
  const glanceTiming = `8.4s ease-in-out ${spec.phaseDelaySec}s infinite`;
  const shineTiming = `2.8s ease-in-out ${spec.phaseDelaySec}s infinite`;

  // =========================================================================
  // DEDICATED SIDE-PROFILE ANIME SHOT (02 — Looking sideways, flowing hair)
  // =========================================================================
  if (variant === "side-profile" || variant === "side-profile-left") {
    const faceLeft = variant === "side-profile-left";
    const profileClipId = `profile-eye-clip-${uid}`;
    const profileIrisGradId = `profile-iris-grad-${uid}`;

    return (
      <div
        className="relative h-full w-full overflow-hidden"
        style={{ backgroundColor: spec.solidBg }}
      >
        <svg
          viewBox="0 0 360 220"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <clipPath id={profileClipId}>
              <path
                d="M 190,104 L 222,94 C 228,100 228,112 220,118 C 210,121 196,116 190,104 Z"
                className="anime-anim"
                style={
                  reducedMotion
                    ? undefined
                    : {
                        transformOrigin: "208px 112px",
                        animation: `animeBlinkClip ${blinkTiming}`,
                        animationPlayState: animPlayState,
                      }
                }
              />
            </clipPath>
            <linearGradient
              id={profileIrisGradId}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor={spec.irisDeep} />
              <stop offset="52%" stopColor={spec.irisMid} />
              <stop offset="100%" stopColor={spec.irisBright} />
            </linearGradient>
          </defs>

          {/* Solid Atmospheric Ground + Warm/Cool Horizon Rim Band */}
          <rect x="0" y="0" width="360" height="220" fill={spec.solidBg} />
          <rect
            x="0"
            y="148"
            width="360"
            height="72"
            fill={spec.hairHighlight}
            opacity="0.16"
          />

          <g
            transform={
              faceLeft ? "translate(360, 0) scale(-1, 1)" : undefined
            }
          >
            {/* Long Trailing Rear Hair Flowing Backward Across Frame */}
            <g
              className="anime-anim"
              style={
                reducedMotion
                  ? undefined
                  : {
                      transformOrigin: "170px 40px",
                      animation: `animeHairBreezeSlow 4.2s ease-in-out ${spec.phaseDelaySec}s infinite`,
                      animationPlayState: animPlayState,
                    }
              }
            >
              <path
                d="M 155,14 C 102,22 52,58 0,72 L 0,148 C 44,138 82,126 118,142 C 74,162 42,188 12,224 L 154,224 L 176,144 Z"
                fill={HAIR_DEEP}
                stroke={INK_DARK}
                strokeWidth="2"
              />
              {/* Crisp Illuminated Hair Stream Streaks */}
              <path
                d="M 135,54 C 86,66 42,88 4,94 M 120,94 C 78,108 42,124 10,132"
                fill="none"
                stroke={spec.hairHighlight}
                strokeWidth="1.6"
                opacity="0.58"
              />
            </g>

            {/* Neck & Shoulder Silhouette */}
            <path
              d="M 136,158 L 116,226 L 210,226 L 194,174 Z"
              fill={SKIN_SHADOW_WARM}
              stroke={INK_DARK}
              strokeWidth="1.8"
            />
            <path
              d="M 102,208 C 122,192 162,190 218,212 L 224,228 L 94,228 Z"
              fill={spec.collarColor}
              stroke={INK_DARK}
              strokeWidth="2"
            />

            {/* Side-Profile Head, Forehead, Nose Bridge, Parted Lips, Chin & Jaw */}
            <path
              d="M 142,16 C 176,12 214,32 226,76 L 226,90 L 243,124 C 245,129 242,132 234,133 L 231,141 L 236,146 L 230,152 L 233,157 C 228,164 218,178 198,180 C 176,182 152,166 138,144 L 128,88 Z"
              fill={SKIN_BASE}
              stroke={INK_DARK}
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Rim-Light Highlight Edge Along Nose & Chin */}
            <path
              d="M 226,76 L 243,124 L 234,133 L 230,152 L 218,174"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              opacity="0.7"
            />

            {/* Shadow Along Cheek & Under Jawline */}
            <path
              d="M 138,144 C 156,162 184,174 212,175 C 194,179 162,172 138,144 Z"
              fill={SKIN_SHADOW_WARM}
            />

            {/* Subtle Side-Profile Lip Tint */}
            <path
              d="M 225,146 L 234,146 L 228,150 Z"
              fill={spec.lipColor}
              opacity="0.78"
            />

            {/* Side-Viewed Expressive Eye */}
            <g clipPath={`url(#${profileClipId})`}>
              <rect x="184" y="88" width="48" height="36" fill="#F8FAFC" />
              <g
                className="anime-anim"
                style={
                  reducedMotion
                    ? undefined
                    : {
                        animation: `animeEyeGlance ${glanceTiming}`,
                        animationPlayState: animPlayState,
                      }
                }
              >
                <ellipse
                  cx="215"
                  cy="106"
                  rx="10.5"
                  ry="14.5"
                  fill={`url(#${profileIrisGradId})`}
                  stroke={INK_DARK}
                  strokeWidth="1.6"
                />
                <ellipse
                  cx="216"
                  cy="106"
                  rx="4.2"
                  ry="5.8"
                  fill={spec.pupilColor}
                />
                <path
                  d="M 208,111 C 212,119 218,119 222,111"
                  fill="none"
                  stroke={spec.irisGlowRim}
                  strokeWidth="1.8"
                />
                <ellipse cx="212" cy="100" rx="3.4" ry="2.6" fill="#FFFFFF" />
                <circle cx="219" cy="112" r="1.4" fill="#FFFFFF" />
              </g>
            </g>

            {/* Side-Profile Upper Lash & Brow */}
            <g
              className="anime-anim"
              style={
                reducedMotion
                  ? undefined
                  : {
                      animation: `animeBlinkUpperDrop ${blinkTiming}`,
                      animationPlayState: animPlayState,
                    }
              }
            >
              <path
                d="M 188,104 C 202,94 216,92 225,95 L 231,91 C 222,98 205,100 190,105 Z"
                fill={INK_DARK}
              />
            </g>
            <path
              d="M 192,107 C 204,116 216,118 223,115"
              fill="none"
              stroke={INK_DARK}
              strokeWidth="1.2"
            />
            <path
              d="M 192,83 C 206,80 218,82 227,86"
              fill="none"
              stroke={INK_DARK}
              strokeWidth="2.1"
              strokeLinecap="round"
            />

            {/* Flowing Side-Profile Hair Crown, Bangs & Stray Strands Sweeping Forward */}
            <g
              className="anime-anim"
              style={
                reducedMotion
                  ? undefined
                  : {
                      transformOrigin: "180px 10px",
                      animation: `animeHairBreezeMid 3.8s ease-in-out ${spec.phaseDelaySec}s infinite`,
                      animationPlayState: animPlayState,
                    }
              }
            >
              <path
                d="M 124,0 L 234,0 L 238,76 C 228,62 214,68 204,88 C 198,64 186,62 174,108 C 170,138 176,174 190,194 C 166,172 152,138 148,96 C 140,124 132,162 126,192 L 106,120 C 110,64 114,24 124,0 Z"
                fill={HAIR_MAIN}
                stroke={INK_DARK}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </g>

            {/* Loose Stray Wind Strands Blowing Across Cheek/Horizon */}
            <g
              className="anime-anim"
              style={
                reducedMotion
                  ? undefined
                  : {
                      transformOrigin: "178px 42px",
                      animation: `animeHairBreezeFine 3.1s ease-in-out ${spec.phaseDelaySec}s infinite`,
                      animationPlayState: animPlayState,
                    }
              }
            >
              <path
                d="M 220,56 C 244,72 274,80 310,74 C 276,84 244,78 218,62 Z"
                fill={HAIR_MAIN}
              />
              <path
                d="M 176,86 C 204,132 232,164 268,184 C 232,160 206,128 182,88 Z"
                fill={HAIR_DEEP}
              />
              <path
                d="M 142,102 C 102,134 52,146 8,142 C 52,150 104,138 146,108 Z"
                fill={spec.hairHighlight}
                opacity="0.45"
              />
            </g>
          </g>
        </svg>
      </div>
    );
  }

  // =========================================================================
  // FRONTAL / THREE-QUARTER / EXTREME SHOTS (Variations 01, 03, 04, 05, 06, 07, 08)
  // =========================================================================
  const shotAdjust = (() => {
    switch (variant) {
      case "extreme-eye-hair":
        return {
          viewBox: "100 58 144 98",
          lidDrop: 0.5,
          gazeX: 0.5,
          gazeY: 0,
          smile: 0,
          tiltDeg: -2.2,
          showCollar: false,
          extraCrossHair: true,
        };
      case "extreme-eye-right":
        return {
          viewBox: "198 58 144 98",
          lidDrop: 0,
          gazeX: -0.8,
          gazeY: -0.5,
          smile: 0,
          tiltDeg: 2.2,
          showCollar: false,
          extraCrossHair: true,
        };
      case "emotional-down":
        return {
          viewBox: "62 18 316 196",
          lidDrop: 4.8,
          gazeX: -1.4,
          gazeY: 4.4,
          smile: -0.4,
          tiltDeg: -4.2,
          showCollar: false,
          extraCrossHair: false,
        };
      case "direct-gaze":
        return {
          viewBox: "42 6 356 226",
          lidDrop: 1.4,
          gazeX: 0,
          gazeY: 0,
          smile: 0.2,
          tiltDeg: 0,
          showCollar: true,
          extraCrossHair: false,
        };
      case "smile-soft":
        return {
          viewBox: "76 48 288 176",
          lidDrop: -0.6,
          gazeX: 0,
          gazeY: 0,
          smile: 3.4,
          tiltDeg: 1.6,
          showCollar: false,
          extraCrossHair: false,
        };
      case "dynamic-wind":
        return {
          viewBox: "56 12 328 206",
          lidDrop: -1.8,
          gazeX: 2.2,
          gazeY: -0.8,
          smile: 0.6,
          tiltDeg: -6.5,
          showCollar: false,
          extraCrossHair: true,
        };
      case "partial-eye-crop":
        return {
          viewBox: "162 42 208 138",
          lidDrop: 1.8,
          gazeX: -1.8,
          gazeY: 0.4,
          smile: 0,
          tiltDeg: 1.8,
          showCollar: false,
          extraCrossHair: true,
        };
      case "wider-portrait":
        return {
          viewBox: "-10 -12 460 274",
          lidDrop: 0.6,
          gazeX: 0,
          gazeY: 0,
          smile: 1.4,
          tiltDeg: 0,
          showCollar: true,
          extraCrossHair: false,
        };
      default: // "full" for EventDetailCard modal
        return {
          viewBox: "0 0 440 240",
          lidDrop: spec.upperLidDrop,
          gazeX: spec.baseGazeX,
          gazeY: spec.baseGazeY,
          smile: spec.mouthSmileCurve,
          tiltDeg: 0,
          showCollar: false,
          extraCrossHair: false,
        };
    }
  })();

  const topY = -15.5 + shotAdjust.lidDrop;
  const botY =
    variant === "smile-soft" ? 15.2 : 17.5 - spec.lowerLidLift;
  const eyeAperture = `M -31,6 L -26,9.5 C -11,${botY} 11,${botY} 26,9.5 C 30,4 31,-3 28,-10 C 13,${topY} -13,${topY} -31,6 Z`;

  const renderAnimeEye = (side: "left" | "right") => {
    const isLeft = side === "left";
    const cx = isLeft ? 162 : 278;
    const cy = 115;
    const mirrorX = isLeft ? 1 : -1;
    const clipId = `eye-clip-${uid}-${side}`;
    const socketClipId = `socket-clip-${uid}-${side}`;
    const irisGradId = `iris-grad-${uid}-${side}`;
    const upperShadeGradId = `upper-shade-${uid}-${side}`;
    const irisClipId = `iris-mask-${uid}-${side}`;

    return (
      <g transform={`translate(${cx}, ${cy}) scale(${mirrorX}, 1)`}>
        <defs>
          <clipPath id={clipId}>
            <path
              d={eyeAperture}
              className="anime-anim"
              style={
                reducedMotion
                  ? undefined
                  : {
                      transformOrigin: "0px 11px",
                      animation: `animeBlinkClip ${blinkTiming}`,
                      animationPlayState: animPlayState,
                    }
              }
            />
          </clipPath>

          <clipPath id={socketClipId}>
            <path d={eyeAperture} />
          </clipPath>

          <clipPath id={irisClipId}>
            <ellipse cx="0" cy="0" rx="16.8" ry="18.8" />
          </clipPath>

          <linearGradient id={irisGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={spec.irisDeep} />
            <stop offset="48%" stopColor={spec.irisMid} />
            <stop offset="100%" stopColor={spec.irisBright} />
          </linearGradient>

          <linearGradient id={upperShadeGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1B1326" stopOpacity="0.48" />
            <stop offset="65%" stopColor="#3B2B4A" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M -31,6 C -28,4 -25,4 -23,7 C -25,9.5 -28,9.5 -31,6 Z"
          fill="#E8A2A4"
          opacity="0.82"
        />

        <g clipPath={`url(#${clipId})`}>
          <rect x="-38" y="-28" width="76" height="56" fill="#F8FAFC" />

          <g ref={isLeft ? leftHoverGazeRef : rightHoverGazeRef}>
            <g
              className="anime-anim"
              style={
                reducedMotion
                  ? undefined
                  : {
                      animation: `animeEyeGlance ${glanceTiming}`,
                      animationPlayState: animPlayState,
                    }
              }
            >
              <g
                transform={`translate(${
                  isLeft ? shotAdjust.gazeX : -shotAdjust.gazeX
                }, ${shotAdjust.gazeY})`}
              >
                <g clipPath={`url(#${irisClipId})`}>
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="16.8"
                    ry="18.8"
                    fill={`url(#${irisGradId})`}
                  />

                  <g
                    stroke={spec.irisDeep}
                    strokeOpacity="0.32"
                    strokeWidth="0.9"
                  >
                    <line x1="0" y1="-17" x2="0" y2="-6" />
                    <line x1="6.5" y1="-16" x2="2" y2="-5.5" />
                    <line x1="-6.5" y1="-16" x2="-2" y2="-5.5" />
                    <line x1="12" y1="-12" x2="4.5" y2="-4" />
                    <line x1="-12" y1="-12" x2="-4.5" y2="-4" />
                    <line x1="15" y1="-4" x2="6.5" y2="-1" />
                    <line x1="-15" y1="-4" x2="-6.5" y2="-1" />
                    <line x1="13" y1="7.5" x2="5.5" y2="3" />
                    <line x1="-13" y1="7.5" x2="-5.5" y2="3" />
                  </g>

                  <path
                    d="M -13.5,4.5 C -6.5,16.5 6.5,16.5 13.5,4.5 C 6.5,11 -6.5,11 -13.5,4.5 Z"
                    fill={spec.irisGlowRim}
                    opacity="0.88"
                  />
                  <path
                    d="M -9,9.5 C -4,14.5 4,14.5 9,9.5"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    opacity="0.72"
                  />

                  <ellipse
                    cx="0"
                    cy="-0.5"
                    rx="6"
                    ry="7.2"
                    fill={spec.pupilColor}
                  />
                  <ellipse
                    cx="0"
                    cy="-0.5"
                    rx="9.4"
                    ry="10.8"
                    fill="none"
                    stroke={spec.irisBright}
                    strokeOpacity="0.48"
                    strokeWidth="1"
                  />

                  <g
                    className="anime-anim"
                    style={
                      reducedMotion
                        ? undefined
                        : {
                            transformOrigin: "0px 0px",
                            animation: `animeEyeShinePulse ${shineTiming}`,
                            animationPlayState: animPlayState,
                          }
                    }
                  >
                    <ellipse
                      cx="-6"
                      cy="-6.8"
                      rx="5.2"
                      ry="4.0"
                      transform="rotate(-18 -6 -6.8)"
                      fill="#FFFFFF"
                      opacity="0.98"
                    />
                    <circle
                      cx="5.8"
                      cy="6.8"
                      r="2.5"
                      fill="#FFFFFF"
                      opacity="0.94"
                    />
                    <circle
                      cx="7.4"
                      cy="-5.6"
                      r="1.45"
                      fill="#FFFFFF"
                      opacity="0.88"
                    />
                  </g>
                </g>

                <ellipse
                  cx="0"
                  cy="0"
                  rx="16.8"
                  ry="18.8"
                  fill="none"
                  stroke={INK_DARK}
                  strokeWidth="1.75"
                />
              </g>
            </g>
          </g>

          <rect
            x="-38"
            y="-26"
            width="76"
            height="19"
            fill={`url(#${upperShadeGradId})`}
          />
        </g>

        <g
          className="anime-anim"
          style={
            reducedMotion
              ? undefined
              : {
                  animation: `animeBlinkLowerLift ${blinkTiming}`,
                  animationPlayState: animPlayState,
                }
          }
        >
          <path
            d={`M -25,9.5 C -10,${botY} 10,${botY} 26,9.5`}
            fill="none"
            stroke="#EAAFB0"
            strokeWidth="1.2"
            opacity="0.65"
          />
          <path
            d={`M -25,9.5 C -10,${botY + 0.8} 10,${botY + 0.8} 26,9.5`}
            fill="none"
            stroke={INK_DARK}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d={`M -17,${botY - 1} L -19,${botY + 3.8} M -9,${botY + 0.5} L -10,${
              botY + 5.2
            } M -1,${botY + 1} L -1,${botY + 5.6} M 8,${botY + 0.5} L 10,${
              botY + 5.2
            } M 16,${botY - 1} L 19,${botY + 3.8}`}
            fill="none"
            stroke={INK_DARK}
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.85"
          />
        </g>

        <path
          d={`M -24,${topY - 3} C -7,${topY - 9} 13,${topY - 8} 27,${topY - 2}`}
          fill="none"
          stroke={SKIN_SHADOW_DEEP}
          strokeWidth="1.15"
          strokeLinecap="round"
          opacity="0.8"
        />

        <g clipPath={`url(#${socketClipId})`}>
          <g
            className="anime-anim"
            style={
              reducedMotion
                ? undefined
                : {
                    animation: `animeBlinkUpperDrop ${blinkTiming}`,
                    animationPlayState: animPlayState,
                  }
            }
          >
            <path
              d={`M -36,-56 L 36,-56 L 30,-9 C 13,${topY} -13,${topY} -31,6 Z`}
              fill={SKIN_BASE}
            />
            <path
              d={`M -36,-28 L 36,-28 L 30,-9 C 13,${topY} -13,${topY} -31,6 Z`}
              fill={SKIN_SHADOW_WARM}
              opacity="0.72"
            />
          </g>
        </g>

        <g
          className="anime-anim"
          style={
            reducedMotion
              ? undefined
              : {
                  animation: `animeBlinkUpperDrop ${blinkTiming}`,
                  animationPlayState: animPlayState,
                }
          }
        >
          <path
            d={`M -33,7 C -15,${topY - 2} 15,${topY - 3} 30,-10 L 37,-14 C 32,-8 29,-4 27,-1 C 13,${
              topY + 2
            } -13,${topY + 2} -31,7 Z`}
            fill={INK_DARK}
          />
          <path
            d={`M 29,-8 L 37,-10 M 26,-11 L 34,-17 M 20,${topY + 1} L 26,${
              topY - 6
            } M 11,${topY} L 16,${topY - 7} M -26,2 L -32,-2`}
            fill="none"
            stroke={INK_DARK}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </g>
      </g>
    );
  };

  const renderBrow = (side: "left" | "right") => {
    const isLeft = side === "left";
    const cx = isLeft ? 162 : 278;
    const cy = 86 + spec.browYOffset;
    const mirrorX = isLeft ? 1 : -1;
    const rot = isLeft ? spec.browAngleDeg : -spec.browAngleDeg;
    return (
      <g transform={`translate(${cx}, ${cy}) rotate(${rot}) scale(${mirrorX}, 1)`}>
        <path
          d="M -27,2 C -10,-4 10,-3 27,3"
          fill="none"
          stroke={INK_DARK}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </g>
    );
  };

  const mouthY = 178;
  const mouthEndOffset = shotAdjust.smile;

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ backgroundColor: spec.solidBg }}
    >
      <svg
        viewBox={shotAdjust.viewBox}
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`cheek-blush-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={spec.blushTint} stopOpacity="0.48" />
            <stop offset="100%" stopColor={spec.blushTint} stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`neck-shadow-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={SKIN_SHADOW_DEEP} />
            <stop offset="48%" stopColor={SKIN_SHADOW_WARM} />
            <stop offset="100%" stopColor={SKIN_BASE} />
          </linearGradient>
        </defs>

        <rect x="-40" y="-40" width="520" height="320" fill={spec.solidBg} />

        {/* Dynamic Shot Tilt Container */}
        <g transform={`rotate(${shotAdjust.tiltDeg} 220 120)`}>
          {/* REAR FLOWING HAIR */}
          <g
            className="anime-anim"
            style={
              reducedMotion
                ? undefined
                : {
                    transformOrigin: "110px 10px",
                    animation: `animeHairBreezeSlow 4.8s ease-in-out ${spec.phaseDelaySec}s infinite`,
                    animationPlayState: animPlayState,
                  }
            }
          >
            <path
              d="M 118,20 C 78,36 52,96 42,165 C 36,204 28,236 14,274 L 168,274 L 154,175 C 134,148 118,95 118,20 Z"
              fill={HAIR_DEEP}
              stroke={INK_DARK}
              strokeWidth="2"
            />
            <path
              d="M 62,124 C 52,168 48,206 36,262 M 84,140 C 74,178 72,214 66,262"
              fill="none"
              stroke={spec.hairHighlight}
              strokeWidth="1.2"
              opacity="0.34"
            />
          </g>

          <g
            className="anime-anim"
            style={
              reducedMotion
                ? undefined
                : {
                    transformOrigin: "330px 10px",
                    animation: `animeHairBreezeSlow 5.2s ease-in-out ${
                      spec.phaseDelaySec - 0.7
                    }s infinite`,
                    animationPlayState: animPlayState,
                  }
            }
          >
            <path
              d="M 322,20 C 362,36 388,96 398,165 C 404,204 412,236 426,274 L 272,274 L 286,175 C 306,148 322,95 322,20 Z"
              fill={HAIR_DEEP}
              stroke={INK_DARK}
              strokeWidth="2"
            />
            <path
              d="M 378,124 C 388,168 392,206 404,262 M 356,140 C 366,178 368,214 374,262"
              fill="none"
              stroke={spec.hairHighlight}
              strokeWidth="1.2"
              opacity="0.34"
            />
          </g>

          {/* NECK & OPTIONAL SHOULDERS / COLLAR FOR WIDER SHOTS */}
          <path
            d="M 188,184 L 181,264 L 259,264 L 252,184 Z"
            fill={`url(#neck-shadow-${uid})`}
            stroke={INK_DARK}
            strokeWidth="1.8"
          />

          {shotAdjust.showCollar && (
            <g>
              <path
                d="M 110,276 C 122,234 152,222 184,224 L 220,256 L 256,224 C 288,222 318,234 330,276 Z"
                fill={spec.collarColor}
                stroke={INK_DARK}
                strokeWidth="2"
              />
              <path
                d="M 184,224 L 220,256 L 256,224"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                opacity="0.55"
              />
            </g>
          )}

          {/* BASE FEMININE ANIME FACE */}
          <path
            d="M 114,42 C 110,92 114,132 126,158 C 138,182 178,200 206,207 C 216,209 224,209 234,207 C 262,200 302,182 314,158 C 326,132 330,92 326,42 C 320,8 274,-6 220,-6 C 166,-6 120,8 114,42 Z"
            fill={SKIN_BASE}
            stroke={INK_DARK}
            strokeWidth="2"
          />

          <path
            d="M 115,44 C 146,34 186,44 220,42 C 254,44 294,34 325,44 L 325,86 C 292,72 256,82 220,76 C 184,82 148,72 115,86 Z"
            fill={SKIN_SHADOW_WARM}
            opacity="0.65"
          />
          <path
            d="M 116,118 C 122,150 144,182 198,203 C 162,186 134,158 124,118 Z"
            fill={SKIN_SHADOW_WARM}
            opacity="0.55"
          />

          <ellipse
            cx="152"
            cy="144"
            rx="22"
            ry="10"
            fill={`url(#cheek-blush-${uid})`}
          />
          <ellipse
            cx="288"
            cy="144"
            rx="22"
            ry="10"
            fill={`url(#cheek-blush-${uid})`}
          />

          <path
            d="M 219,136 L 222,151 L 217,154 Z"
            fill={SKIN_SHADOW_WARM}
            opacity="0.72"
          />
          <path
            d="M 218,153 Q 220,155 222,153"
            fill="none"
            stroke={INK_DARK}
            strokeWidth="1.35"
            strokeLinecap="round"
          />

          <path
            d={`M 207,${mouthY - mouthEndOffset} Q 220,${
              mouthY + 2
            } 233,${mouthY - mouthEndOffset}`}
            fill="none"
            stroke={INK_DARK}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <ellipse
            cx="220"
            cy={mouthY + 3.5}
            rx="8.5"
            ry="2.6"
            fill={spec.lipColor}
            opacity="0.58"
          />
          <ellipse
            cx="222"
            cy={mouthY + 3.2}
            rx="3.2"
            ry="0.9"
            fill="#FFFFFF"
            opacity="0.6"
          />

          {/* BIG SHINY EYES */}
          {renderAnimeEye("left")}
          {renderAnimeEye("right")}

          {/* EYEBROWS */}
          {renderBrow("left")}
          {renderBrow("right")}

          {/* INDEPENDENT MOVING FOREHEAD BANGS */}
          <g
            className="anime-anim"
            style={
              reducedMotion
                ? undefined
                : {
                    transformOrigin: "145px 0px",
                    animation: `animeHairBreezeMid 4.2s ease-in-out ${spec.phaseDelaySec}s infinite`,
                    animationPlayState: animPlayState,
                  }
            }
          >
            <path
              d="M 94,-10 L 176,-10 C 170,28 162,58 148,86 C 146,56 142,42 136,78 C 128,48 122,42 114,96 C 106,128 104,158 118,184 C 98,156 90,120 92,72 Z"
              fill={HAIR_MAIN}
              stroke={INK_DARK}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </g>

          <g
            className="anime-anim"
            style={
              reducedMotion
                ? undefined
                : {
                    transformOrigin: "220px 0px",
                    animation: `animeHairBreezeMid 3.7s ease-in-out ${
                      spec.phaseDelaySec - 1.1
                    }s infinite`,
                    animationPlayState: animPlayState,
                  }
            }
          >
            <path
              d="M 168,-10 L 274,-10 C 266,30 256,64 242,90 C 240,56 234,42 224,84 C 218,52 212,44 202,94 C 194,58 188,42 178,80 C 174,48 172,22 168,-10 Z"
              fill={HAIR_MAIN}
              stroke={INK_DARK}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M 148,38 Q 184,30 220,36 Q 256,30 292,38"
              fill="none"
              stroke={spec.hairHighlight}
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.44"
            />
          </g>

          <g
            className="anime-anim"
            style={
              reducedMotion
                ? undefined
                : {
                    transformOrigin: "295px 0px",
                    animation: `animeHairBreezeMid 4.5s ease-in-out ${
                      spec.phaseDelaySec - 2.0
                    }s infinite`,
                    animationPlayState: animPlayState,
                  }
            }
          >
            <path
              d="M 264,-10 L 346,-10 L 348,72 C 350,120 342,156 322,184 C 336,158 334,128 326,96 C 318,42 312,48 304,78 C 298,42 294,56 292,86 C 278,58 270,28 264,-10 Z"
              fill={HAIR_MAIN}
              stroke={INK_DARK}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </g>

          {/* INDIVIDUAL LOOSE HAIR STRANDS SWAYING ACROSS FACE & EYES */}
          <g
            className="anime-anim"
            style={
              reducedMotion
                ? undefined
                : {
                    transformOrigin: "150px 18px",
                    animation: `animeHairBreezeFine 3.3s ease-in-out ${spec.phaseDelaySec}s infinite`,
                    animationPlayState: animPlayState,
                  }
            }
          >
            <path
              d="M 144,18 C 138,62 128,112 132,162 C 134,120 142,74 148,22 Z"
              fill={HAIR_MAIN}
            />
            <path
              d="M 192,24 C 188,68 182,102 184,128 C 187,102 192,68 195,26 Z"
              fill={HAIR_DEEP}
              opacity="0.92"
            />
            <path
              d="M 114,48 C 102,104 108,158 134,196 C 116,156 112,104 120,52 Z"
              fill={HAIR_MAIN}
              stroke={INK_DARK}
              strokeWidth="1.1"
            />
          </g>

          <g
            className="anime-anim"
            style={
              reducedMotion
                ? undefined
                : {
                    transformOrigin: "290px 18px",
                    animation: `animeHairBreezeFine 3.6s ease-in-out ${
                      spec.phaseDelaySec - 1.4
                    }s infinite`,
                    animationPlayState: animPlayState,
                  }
            }
          >
            <path
              d="M 296,18 C 302,62 312,112 308,162 C 306,120 298,74 292,22 Z"
              fill={HAIR_MAIN}
            />
            <path
              d="M 248,24 C 252,68 258,102 256,128 C 253,102 248,68 245,26 Z"
              fill={HAIR_DEEP}
              opacity="0.92"
            />
            <path
              d="M 326,48 C 338,104 332,158 306,196 C 324,156 328,104 320,52 Z"
              fill={HAIR_MAIN}
              stroke={INK_DARK}
              strokeWidth="1.1"
            />
          </g>

          {/* Extra Wind-Swept Cross-Face Strands for Extreme / Dynamic / Partial Shots */}
          {shotAdjust.extraCrossHair && (
            <g
              className="anime-anim"
              style={
                reducedMotion
                  ? undefined
                  : {
                      transformOrigin: "220px 10px",
                      animation: `animeHairBreezeFine 2.9s ease-in-out ${
                        spec.phaseDelaySec - 0.5
                      }s infinite`,
                      animationPlayState: animPlayState,
                    }
              }
            >
              <path
                d="M 118,46 C 154,94 196,126 266,144 C 200,122 158,88 124,42 Z"
                fill={HAIR_DEEP}
                opacity="0.88"
              />
              <path
                d="M 314,34 C 266,84 220,108 148,118 C 222,112 268,90 320,38 Z"
                fill={HAIR_MAIN}
                opacity="0.9"
              />
              <path
                d="M 164,20 C 174,66 176,108 158,144 C 172,106 170,66 160,22 Z"
                fill={HAIR_DEEP}
                opacity="0.86"
              />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
