"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS_DATA } from "@/data/projectsData";
import { ProjectItem } from "@/data/types";
import { useSeriesStore } from "@/store/useSeriesStore";

const SCULPTED_CLIP_PATH =
  "M 0.028 0.004 Q 0.500 0.014, 0.972 0.004 Q 0.996 0.006, 0.998 0.036 Q 0.956 0.500, 0.998 0.964 Q 0.996 0.994, 0.972 0.996 Q 0.500 0.986, 0.028 0.996 Q 0.004 0.994, 0.002 0.964 Q 0.044 0.500, 0.002 0.036 Q 0.004 0.006, 0.028 0.004 Z";

const SCULPTED_STROKE_PATH =
  "M 28 4 Q 500 14, 972 4 Q 996 6, 998 36 Q 956 500, 998 964 Q 996 994, 972 996 Q 500 986, 28 996 Q 4 994, 2 964 Q 44 500, 2 36 Q 4 6, 28 4 Z";

interface ProjectScrollShowcaseProps {
  sectionRef?: React.RefObject<HTMLElement | null>;
}

interface ViewportMetrics {
  width: number;
  height: number;
}

const DEFAULT_METRICS: ViewportMetrics = { width: 1440, height: 900 };
let cachedMetrics: ViewportMetrics = DEFAULT_METRICS;

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServer() {
  return false;
}

function subscribeViewport(cb: () => void) {
  window.addEventListener("resize", cb, { passive: true });
  return () => window.removeEventListener("resize", cb);
}

function getViewportMetrics(): ViewportMetrics {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (cachedMetrics.width !== w || cachedMetrics.height !== h) {
    cachedMetrics = { width: w, height: h };
  }
  return cachedMetrics;
}

function getViewportMetricsServer(): ViewportMetrics {
  return DEFAULT_METRICS;
}

export function ProjectScrollShowcase({
  sectionRef: externalRef,
}: ProjectScrollShowcaseProps) {
  const internalRef = useRef<HTMLElement | null>(null);
  const stageRef = externalRef ?? internalRef;

  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const highlightRefs = useRef<(SVGPathElement | null)[]>([]);
  // charRefs[projectIdx][charIdx] -> HTMLSpanElement
  const charRefs = useRef<(HTMLSpanElement | null)[][]>([]);
  const progressRef = useRef(0);
  const applyProgressRef = useRef<((p: number) => void) | null>(null);

  const setViewMode = useSeriesStore((s) => s.setViewMode);
  const setSelectedProjectId = useSeriesStore((s) => s.setSelectedProjectId);

  const [reducedIndex, setReducedIndex] = useState(0);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServer
  );
  const viewport = useSyncExternalStore(
    subscribeViewport,
    getViewportMetrics,
    getViewportMetricsServer
  );

  const projects: ProjectItem[] = PROJECTS_DATA;

  // Precompute character arrays and angular layout on the invisible cylinder
  const cylinderWords = useMemo(() => {
    const words = projects.map((project) => {
      const label = (project.showcaseName ?? project.title).toUpperCase();
      const chars = label.split("");
      const count = Math.max(2, chars.length);
      // Guarantee wide cylindrical spread on short names (e.g. SAHYAK) and clean spacing on long names
      const charStep = Math.max(0.115, Math.min(0.32, 1.85 / (count - 1)));
      const halfSpan = ((chars.length - 1) / 2) * charStep;
      return {
        id: project.id,
        label,
        chars,
        charStep,
        halfSpan,
      };
    });

    // Place words sequentially along the cylinder with clean inter-word angular gap
    const centerAngles: number[] = [];
    let acc = 0;
    words.forEach((w, idx) => {
      if (idx === 0) {
        centerAngles.push(0);
      } else {
        const prev = words[idx - 1];
        acc += prev.halfSpan + w.halfSpan + 0.26;
        centerAngles.push(acc);
      }
    });

    return words.map((w, idx) => ({
      ...w,
      centerAngle: centerAngles[idx],
    }));
  }, [projects]);

  // Subtle ambient low-opacity particles on pure black
  const particles = useMemo(() => {
    return Array.from({ length: 34 }, (_, i) => {
      const s1 = Math.sin(i * 19.31 + 1.7) * 43758.5453;
      const s2 = Math.sin(i * 73.17 + 4.2) * 43758.5453;
      const s3 = Math.sin(i * 41.89 + 9.1) * 43758.5453;
      const x = (s1 - Math.floor(s1)) * 100;
      const y = (s2 - Math.floor(s2)) * 100;
      const size = 1 + Math.floor((s3 - Math.floor(s3)) * 2);
      const opacity = 0.08 + (s3 - Math.floor(s3)) * 0.18;
      return { id: i, x, y, size, opacity };
    });
  }, []);

  useEffect(() => {
    if (!stageRef.current || projects.length === 0) return;

    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion) {
      return;
    }

    const isMobile = viewport.width < 640;
    const isTablet = viewport.width >= 640 && viewport.width < 1024;

    const stageWidth = Math.min(1240, viewport.width);
    const cylinderRadiusX = isMobile
      ? stageWidth * 0.52
      : isTablet
        ? stageWidth * 0.5
        : stageWidth * 0.5;

    const scrollPerProject = isMobile ? 680 : 980;
    const desiredGapPx = isMobile
      ? 85
      : isTablet
        ? 110
        : Math.max(105, Math.min(155, Math.round(viewport.height * 0.145)));

    // Interpolate current cylinder angle continuously from fractional progress p
    const getAngleAtProgress = (p: number) => {
      const clamped = Math.max(0, Math.min(cylinderWords.length - 1, p));
      const low = Math.floor(clamped);
      const high = Math.min(cylinderWords.length - 1, low + 1);
      const frac = clamped - low;
      return (
        cylinderWords[low].centerAngle * (1 - frac) +
        cylinderWords[high].centerAngle * frac
      );
    };

    const applyProgress = (p: number) => {
      progressRef.current = p;
      const currentCylinderAngle = getAngleAtProgress(p);

      // Compute a single uniform slot height across all loaded cards so spacing never drifts
      const fallbackCardW = isMobile
        ? viewport.width * 0.84
        : isTablet
          ? 560
          : Math.min(660, viewport.width * 0.5);
      const fallbackCardH = Math.round(fallbackCardW / 2.2);
      let uniformCardH = fallbackCardH;
      for (let i = 0; i < projects.length; i++) {
        const h = cardRefs.current[i]?.offsetHeight ?? 0;
        if (h > 40) {
          uniformCardH = Math.max(uniformCardH, h);
        }
      }
      const stepPx = uniformCardH * 0.94 + desiredGapPx;

      // 1. Update Vertical Project Preview Stack (strictly 3 visible slots: -1, 0, +1)
      projects.forEach((_, idx) => {
        const d = idx - p;
        const absD = Math.abs(d);
        const cardEl = cardRefs.current[idx];
        if (!cardEl) return;

        const yPx = d * stepPx;

        // Incoming scales 0.88 -> 1.0 as it becomes active; hide completely beyond +/- 1.25
        const scale = Math.max(0.82, 1.0 - Math.min(absD, 1.3) * 0.12);
        const opacity =
          absD >= 1.25 ? 0 : Math.max(0, 1 - Math.pow(absD / 1.25, 1.35));
        const blurPx = Math.min(absD, 1.25) * 2.6;
        const zIndex = absD < 0.5 ? 30 : absD < 1.25 ? 20 : 0;

        gsap.set(cardEl, {
          y: yPx,
          scale,
          opacity,
          zIndex,
          visibility: absD >= 1.25 ? "hidden" : "visible",
          filter: blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : "blur(0px)",
          pointerEvents: absD < 0.45 ? "auto" : "none",
        });

        const highlightEl = highlightRefs.current[idx];
        if (highlightEl) {
          gsap.set(highlightEl, {
            opacity: 0.35 + Math.max(0, 1 - absD * 1.6) * 0.65,
          });
        }
      });

      // 2. Update 3D Cylindrical Character-by-Character Typography
      cylinderWords.forEach((word, wIdx) => {
        const wordDist = Math.abs(wIdx - p);
        const wordFocus = Math.max(0, 1 - Math.min(wordDist, 1));
        const wordCharEls = charRefs.current[wIdx] ?? [];

        word.chars.forEach((ch, cIdx) => {
          const span = wordCharEls[cIdx];
          if (!span) return;

          const charLocalAngle =
            (cIdx - (word.chars.length - 1) / 2) * word.charStep;
          const theta = word.centerAngle + charLocalAngle - currentCylinderAngle;
          const absTheta = Math.abs(theta);

          if (absTheta > 1.46) {
            gsap.set(span, { opacity: 0 });
            return;
          }

          // Concave horizontal cylinder arc:
          // - x spreads via sin(theta)
          // - z recesses deepest at center (theta = 0) and curves forward at edges
          // - apparent size is smallest at center and larger at outer approaching/leaving edges
          const xPx = Math.sin(theta) * cylinderRadiusX;
          const zPx = -240 * Math.cos(theta) + 40;
          const rotYDeg = (-theta * 180) / Math.PI;
          const clampedThetaRatio = Math.min(absTheta / 1.18, 1);
          const charScale = 0.7 + Math.pow(clampedThetaRatio, 1.35) * 0.56;

          // Edge fade + active word emphasis (active bright white, neighbor muted grey)
          const edgeFade =
            absTheta > 0.98
              ? Math.max(0, 1 - (absTheta - 0.98) / 0.48)
              : 1;
          const baseWordOpacity = 0.24 + wordFocus * 0.68;
          const charOpacity = baseWordOpacity * edgeFade;

          // Subtle depth blur on inactive words & outer curve edges
          const charBlur =
            (1 - wordFocus) * 2.2 + Math.max(0, absTheta - 0.78) * 3.5;

          gsap.set(span, {
            x: xPx,
            z: zPx,
            rotateY: rotYDeg * 0.72,
            scale: charScale,
            opacity: charOpacity,
            color: wordFocus > 0.5 ? "#F2F2F2" : "#8A8A8A",
            filter:
              charBlur > 0.1 ? `blur(${charBlur.toFixed(2)}px)` : "blur(0px)",
          });
        });
      });
    };

    applyProgressRef.current = applyProgress;

    const ctx = gsap.context(() => {
      const proxy = { progress: 0 };
      applyProgress(0);

      gsap.to(proxy, {
        progress: Math.max(0, projects.length - 1),
        ease: "none",
        onUpdate: () => applyProgress(proxy.progress),
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top top",
          end: () => `+=${Math.max(1, projects.length - 1) * scrollPerProject}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, stageRef);

    const refreshId = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 90);

    return () => {
      clearTimeout(refreshId);
      applyProgressRef.current = null;
      ctx.revert();
    };
  }, [projects, cylinderWords, reducedMotion, viewport, stageRef]);

  const handleOpenProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    setViewMode("archive");
  };

  if (projects.length === 0) return null;

  // Reduced-Motion Accessible Stage
  if (reducedMotion) {
    const activeProject = projects[reducedIndex];
    const displayTitle = (
      activeProject.showcaseName ?? activeProject.title
    ).toUpperCase();
    const chars = displayTitle.split("");
    const step = Math.min(0.115, 0.92 / Math.max(6, chars.length));

    return (
      <section
        id="projects"
        ref={stageRef}
        aria-label="Project Showcase"
        className="relative flex h-screen w-full items-center justify-center bg-black"
      >
        <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
          <defs>
            <clipPath id="sculpted-showcase-frame" clipPathUnits="objectBoundingBox">
              <path d={SCULPTED_CLIP_PATH} />
            </clipPath>
          </defs>
        </svg>

        <div className="relative mx-auto flex h-full w-full max-w-[1240px] items-center justify-center overflow-hidden px-4">
          {/* Layer 2: Curved 3D Typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center select-none"
            style={{ perspective: "950px", transformStyle: "preserve-3d" }}
          >
            {chars.map((ch, idx) => {
              const theta = (idx - (chars.length - 1) / 2) * step;
              const xPx = Math.sin(theta) * 520;
              const zPx = -200 * Math.cos(theta);
              const rotY = ((-theta * 180) / Math.PI) * 0.7;
              const sc = 0.74 + Math.pow(Math.min(Math.abs(theta) / 1.1, 1), 1.35) * 0.5;
              return (
                <span
                  key={idx}
                  className="absolute font-sans text-[12vw] font-light leading-none text-[#F2F2F2] uppercase sm:text-[8.5rem] lg:text-[9.5rem]"
                  style={{
                    transform: `translate3d(${xPx}px, 0, ${zPx}px) rotateY(${rotY}deg) scale(${sc})`,
                  }}
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              );
            })}
          </div>

          {/* Layer 4: Active Project Preview */}
          <button
            type="button"
            onClick={() => handleOpenProject(activeProject.id)}
            className="relative z-30 aspect-[21/10] w-[86vw] max-w-[680px] cursor-pointer bg-transparent focus:outline-none sm:w-[540px] md:w-[620px] lg:w-[680px]"
            style={{
              filter:
                "drop-shadow(0 28px 56px rgba(0, 0, 0, 0.92)) drop-shadow(0 6px 18px rgba(0, 0, 0, 0.7))",
            }}
          >
            <div
              className="h-full w-full overflow-hidden bg-black"
              style={{ clipPath: "url(#sculpted-showcase-frame)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeProject.coverImage}
                alt={displayTitle}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <svg
              viewBox="0 0 1000 1000"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <path
                d={SCULPTED_STROKE_PATH}
                fill="none"
                stroke="rgba(255, 255, 255, 0.2)"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </button>

          <div className="absolute bottom-8 z-40 flex gap-2.5">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setReducedIndex(idx)}
                aria-label={p.showcaseName ?? p.title}
                className={`h-1.5 rounded-full transition-all ${
                  idx === reducedIndex ? "w-7 bg-white" : "w-2 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="projects"
      ref={stageRef}
      aria-label="Project Showcase"
      className="relative h-screen w-full bg-black"
    >
      {/* Shared SVG ClipPath for Sculpted Inward-Curved Glass Window Frame */}
      <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
        <defs>
          <clipPath id="sculpted-showcase-frame" clipPathUnits="objectBoundingBox">
            <path d={SCULPTED_CLIP_PATH} />
          </clipPath>
        </defs>
      </svg>

      {/* Layer 1: Pure Black Background + Subtle Ambient Particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {particles.map((pt) => (
          <span
            key={pt.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${pt.x}%`,
              top: `${pt.y}%`,
              width: `${pt.size}px`,
              height: `${pt.size}px`,
              opacity: pt.opacity,
            }}
          />
        ))}
      </div>

      {/* Centered, Fixed-Proportion Visual Stage (max ~1240px) */}
      <div className="relative mx-auto flex h-full w-full max-w-[1240px] items-center justify-center overflow-hidden px-4 sm:px-6">
        {/* Layer 2 (z-10): 3D Cylindrical Character Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center select-none"
          style={{
            perspective: "920px",
            perspectiveOrigin: "50% 50%",
            transformStyle: "preserve-3d",
          }}
        >
          {cylinderWords.map((word, wIdx) => (
            <React.Fragment key={word.id}>
              {word.chars.map((ch, cIdx) => (
                <span
                  key={`${word.id}-${cIdx}`}
                  ref={(el) => {
                    if (!charRefs.current[wIdx]) {
                      charRefs.current[wIdx] = [];
                    }
                    charRefs.current[wIdx][cIdx] = el;
                  }}
                  className="absolute font-sans text-[12vw] font-light leading-none opacity-0 uppercase will-change-transform sm:text-[5.5rem] md:text-[6.6rem] lg:text-[7.5rem]"
                  style={{
                    transformStyle: "preserve-3d",
                    textShadow:
                      "-1.5px 0 rgba(255, 65, 65, 0.16), 1.5px 0 rgba(70, 185, 255, 0.16)",
                  }}
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </React.Fragment>
          ))}
        </div>

        {/* Layers 3 & 4 (z-20 / z-30): Floating Vertical Project Previews */}
        <div className="relative z-20 flex h-full w-full items-center justify-center">
          {projects.map((project, idx) => {
            const displayTitle = (
              project.showcaseName ?? project.title
            ).toUpperCase();

            return (
              <button
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => handleOpenProject(project.id)}
                aria-label={`Open ${displayTitle}`}
                className="group absolute aspect-[21/10] w-[86vw] max-w-[680px] cursor-pointer bg-transparent opacity-0 focus:outline-none will-change-transform sm:w-[480px] md:w-[560px] lg:w-[600px] xl:w-[660px]"
              >
                <div
                  className="relative h-full w-full"
                  style={{
                    filter:
                      "drop-shadow(0 28px 56px rgba(0, 0, 0, 0.92)) drop-shadow(0 6px 18px rgba(0, 0, 0, 0.7))",
                  }}
                >
                  {/* Clipped Sculpted Display Frame */}
                  <div
                    className="h-full w-full overflow-hidden bg-black"
                    style={{ clipPath: "url(#sculpted-showcase-frame)" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.coverImage}
                      alt={displayTitle}
                      onLoad={() => applyProgressRef.current?.(progressRef.current)}
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Subtle Architectural Edge Highlight */}
                  <svg
                    viewBox="0 0 1000 1000"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <path
                      ref={(el) => {
                        highlightRefs.current[idx] = el;
                      }}
                      d={SCULPTED_STROKE_PATH}
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.2)"
                      strokeWidth="1.2"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
