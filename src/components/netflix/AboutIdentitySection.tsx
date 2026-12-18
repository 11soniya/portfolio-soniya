"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";

interface SocialTileSpec {
  id: string;
  label: string;
  href: string;
  glowColor: string;
  borderHover: string;
  icon: React.ReactNode;
}

function LinkedInBrandLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
      <path
        fill="#FFFFFF"
        d="M8.34 18.34H5.67V9.76h2.67v8.58zM7 8.59a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1zm11.34 9.75h-2.67v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21v4.25h-2.67V9.76h2.56v1.17h.04c.36-.67 1.23-1.39 2.53-1.39 2.7 0 3.2 1.78 3.2 4.09v4.71z"
      />
    </svg>
  );
}

function GitHubBrandLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <path
        fill="#F0F6FC"
        d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"
      />
    </svg>
  );
}

function InstagramBrandLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <defs>
        <linearGradient id="ig-brand-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F58529" />
          <stop offset="35%" stopColor="#DD2A7B" />
          <stop offset="70%" stopColor="#8134AF" />
          <stop offset="100%" stopColor="#515BD4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#ig-brand-grad)" />
      <rect
        x="5.8"
        y="5.8"
        width="12.4"
        height="12.4"
        rx="3.6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="12" r="3.1" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
      <circle cx="16.1" cy="7.9" r="0.95" fill="#FFFFFF" />
    </svg>
  );
}

function XBrandLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#FFFFFF"
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
      />
    </svg>
  );
}

/** Deterministic crisp SVG QR-code matrix for the reverse of the physical badge */
function BadgeQrMatrix() {
  const cells = [
    1, 1, 1, 0, 1, 0, 1, 1, 1,
    1, 0, 1, 0, 0, 1, 1, 0, 1,
    1, 1, 1, 0, 1, 0, 1, 1, 1,
    0, 0, 0, 1, 1, 0, 0, 0, 0,
    1, 0, 1, 1, 0, 1, 1, 0, 1,
    0, 1, 0, 0, 1, 0, 0, 1, 0,
    1, 1, 1, 0, 1, 1, 1, 0, 1,
    1, 0, 1, 0, 0, 1, 0, 1, 0,
    1, 1, 1, 0, 1, 0, 1, 0, 1,
  ];
  return (
    <svg viewBox="0 0 90 90" className="h-14 w-14 shrink-0" aria-hidden="true">
      <rect x="0" y="0" width="90" height="90" rx="4" fill="#FFFFFF" />
      {cells.map((on, i) => {
        if (!on) return null;
        const r = Math.floor(i / 9);
        const c = i % 9;
        return (
          <rect
            key={i}
            x={9 + c * 8}
            y={9 + r * 8}
            width="6.8"
            height="6.8"
            rx="1"
            fill="#111114"
          />
        );
      })}
    </svg>
  );
}

function GmailBrandLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 5.91v12.46c0 .9-.73 1.63-1.63 1.63h-2.93V9.67l-6 4.46-6-4.46V20H3.07c-.9 0-1.63-.73-1.63-1.63V5.91c0-1.41 1.61-2.18 2.71-1.3l1.85 1.48L12 10.67l6-4.58 1.85-1.48c1.1-.88 2.71-.11 2.71 1.3z"
      />
      <path
        fill="#34A853"
        d="M18 9.67V20h2.93c.9 0 1.63-.73 1.63-1.63V5.91c0-1.41-1.61-2.18-2.71-1.3L18 6.09z"
      />
      <path
        fill="#FBBC05"
        d="M1.44 5.91V18.37c0 .9.73 1.63 1.63 1.63H6V9.67L4.15 8.19 1.44 6.09z"
      />
      <path
        fill="#EA4335"
        d="M6 9.67l6 4.46 6-4.46V6.09L12 10.67 6 6.09z"
      />
      <path
        fill="#C5221F"
        d="M1.44 5.91c0-1.41 1.61-2.18 2.71-1.3L6 6.09v3.58L1.44 6.09z"
      />
    </svg>
  );
}

function isValidUrl(url: string | undefined): url is string {
  if (!url) return false;
  const t = url.trim();
  return /^https?:\/\//i.test(t) && !t.includes("placeholder");
}

function isValidContactHref(href: string | undefined): href is string {
  if (!href) return false;
  const t = href.trim();
  return (/^https?:\/\//i.test(t) || /^mailto:/i.test(t)) && !t.includes("placeholder");
}

export function AboutIdentitySection() {
  const reducedMotion = useReducedMotion();

  const pendulumRef = useRef<HTMLDivElement | null>(null);
  const badgeInteractiveRef = useRef<HTMLDivElement | null>(null);
  const frontGlareRef = useRef<HTMLDivElement | null>(null);
  const backGlareRef = useRef<HTMLDivElement | null>(null);

  const [isFlipped, setIsFlipped] = useState(false);
  const [hoveredTileId, setHoveredTileId] = useState<string | null>(null);

  // Damped harmonic pendulum state (rotates around top attachment point!)
  const physics = useRef({
    z: 0.8,
    vz: 0,
    y: 0,
    vy: 0,
    x: 0,
    vx: 0,
    targetZ: 0,
    targetY: 0,
    targetX: 0,
    gx: 50,
    gy: 32,
    targetGx: 50,
    targetGy: 32,
    hovering: false,
    lastClientX: 0,
    isMobile: false,
  });

  useEffect(() => {
    if (reducedMotion) return;

    physics.current.isMobile = window.innerWidth < 768;
    const onResize = () => {
      physics.current.isMobile = window.innerWidth < 768;
    };
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    const startTime = performance.now();
    let prevNow = startTime;

    const tick = (now: number) => {
      const dt = Math.min(0.033, Math.max(0.004, (now - prevNow) / 1000));
      prevNow = now;

      const t = (now - startTime) / 1000;
      const p = physics.current;
      const ampScale = p.isMobile ? 0.55 : 1;

      // Smooth organic lanyard pendulum motion when idle
      const breezeZ =
        (Math.sin(t * 0.72) * 2.25 + Math.sin(t * 0.31) * 0.95) * ampScale;
      const breezeY =
        (Math.sin(t * 0.52) * 4.4 + Math.cos(t * 0.24) * 1.4) * ampScale;
      const breezeX = Math.cos(t * 0.62) * 1.3 * ampScale;

      const restZ = p.hovering ? p.targetZ : breezeZ;
      const restY = p.hovering ? p.targetY : breezeY;
      const restX = p.hovering ? p.targetX : breezeX;

      // Frame-rate independent underdamped pendulum spring around the top reel pivot
      p.vz = (p.vz + (restZ - p.z) * 10.5 * dt) * Math.exp(-1.8 * dt);
      p.z += p.vz * dt;

      p.vy = (p.vy + (restY - p.y) * 13.5 * dt) * Math.exp(-2.6 * dt);
      p.y += p.vy * dt;

      p.vx = (p.vx + (restX - p.x) * 14.0 * dt) * Math.exp(-2.8 * dt);
      p.x += p.vx * dt;

      const glareLerp = 1 - Math.exp(-7.5 * dt);
      p.gx += (p.targetGx - p.gx) * glareLerp;
      p.gy += (p.targetGy - p.gy) * glareLerp;

      if (pendulumRef.current) {
        pendulumRef.current.style.transform = `rotateZ(${p.z.toFixed(
          3
        )}deg) rotateY(${p.y.toFixed(3)}deg) rotateX(${p.x.toFixed(3)}deg)`;
      }

      const glareGradient = `radial-gradient(circle at ${p.gx.toFixed(
        1
      )}% ${p.gy.toFixed(
        1
      )}%, rgba(255, 255, 255, 0.22) 0%, rgba(186, 230, 253, 0.06) 28%, transparent 64%)`;

      if (frontGlareRef.current) {
        frontGlareRef.current.style.background = glareGradient;
      }
      if (backGlareRef.current) {
        backGlareRef.current.style.background = glareGradient;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [reducedMotion]);

  const handleBadgePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    physics.current.hovering = true;
    physics.current.lastClientX = e.clientX;
  };

  const handleBadgePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      reducedMotion ||
      e.pointerType !== "mouse" ||
      !badgeInteractiveRef.current
    ) {
      return;
    }

    const rect = badgeInteractiveRef.current.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    const dx = e.clientX - (physics.current.lastClientX || e.clientX);
    physics.current.lastClientX = e.clientX;

    // Fluid pendulum velocity impulse (deg/s) from cursor sweeps
    const impulse = Math.max(-18, Math.min(18, dx * 0.48));
    physics.current.vz -= impulse;
    physics.current.vy += impulse * 1.35;

    physics.current.targetZ = (0.5 - px) * 6.2;
    physics.current.targetY = (px - 0.5) * 18;
    physics.current.targetX = (0.5 - py) * 9;
    physics.current.targetGx = px * 100;
    physics.current.targetGy = py * 100;
  };

  const handleBadgePointerLeave = () => {
    physics.current.hovering = false;
    physics.current.targetZ = 0;
    physics.current.targetY = 0;
    physics.current.targetX = 0;
    physics.current.targetGx = 50;
    physics.current.targetGy = 32;
  };

  const handleFlipBadge = () => {
    setIsFlipped((prev) => !prev);
    if (!reducedMotion) {
      // Gentle tactile swing when physically turning the badge
      physics.current.vz += 14;
      physics.current.vy += 28;
    }
  };

  const personalRows = [
    { label: "NAME", value: PROFILE_DATA.identity.name },
    { label: "AGE", value: PROFILE_DATA.identity.age },
    { label: "DEGREE", value: PROFILE_DATA.identity.degree },
    { label: "PROGRAM", value: PROFILE_DATA.identity.program },
    { label: "CURRENT CGPA", value: PROFILE_DATA.identity.currentCgpa },
  ];

  // Include ONLY platforms with actual profile URLs or contact email
  const emailHref = PROFILE_DATA.contact.email
    ? `mailto:${PROFILE_DATA.contact.email}`
    : "";

  const allSocialPlatforms: SocialTileSpec[] = [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: PROFILE_DATA.contact.linkedin,
      glowColor: "rgba(10, 102, 194, 0.48)",
      borderHover: "hover:border-[#0A66C2]/70",
      icon: <LinkedInBrandLogo />,
    },
    {
      id: "github",
      label: "GitHub",
      href: PROFILE_DATA.contact.github,
      glowColor: "rgba(240, 246, 252, 0.3)",
      borderHover: "hover:border-white/45",
      icon: <GitHubBrandLogo />,
    },
    {
      id: "gmail",
      label: "Gmail",
      href: emailHref,
      glowColor: "rgba(234, 67, 53, 0.45)",
      borderHover: "hover:border-[#EA4335]/70",
      icon: <GmailBrandLogo />,
    },
    {
      id: "instagram",
      label: "Instagram",
      href: PROFILE_DATA.contact.instagram,
      glowColor: "rgba(221, 42, 123, 0.48)",
      borderHover: "hover:border-pink-400/70",
      icon: <InstagramBrandLogo />,
    },
    {
      id: "x",
      label: "X",
      href: PROFILE_DATA.contact.x,
      glowColor: "rgba(255, 255, 255, 0.32)",
      borderHover: "hover:border-white/45",
      icon: <XBrandLogo />,
    },
  ];

  const availableSocials = allSocialPlatforms.filter((s) =>
    isValidContactHref(s.href)
  );

  return (
    <section
      id="about"
      aria-label="About Soniya"
      className="relative min-h-screen w-full overflow-hidden bg-[#080808] px-5 pt-[82px] pb-16 text-white sm:px-8 md:pt-[60px]"
    >
      {/* Subtle Ambient Lighting Behind Central Badge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[46%] left-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/[0.025] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[44%] left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E50914]/[0.05] blur-[120px]"
      />

      {/* Strict Balanced Three-Column Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1260px] items-start gap-12 lg:grid-cols-12 lg:gap-12">
        {/* LEFT COLUMN — Fixed Editorial Personal Details (aligned with badge body) */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 w-full lg:order-1 lg:col-span-4 lg:pt-[92px]"
        >
          <h2 className="mb-4 font-display text-2xl tracking-[0.14em] text-white uppercase">
            ABOUT ME
          </h2>
          <div className="w-full divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {personalRows.map((row) => (
              <div key={row.label} className="w-full py-3.5 text-left">
                <p className="font-mono text-[10px] leading-none tracking-[0.26em] text-white/45 uppercase">
                  {row.label}
                </p>
                <p className="mt-2 text-[15px] leading-snug font-medium tracking-wide text-white">
                  {row.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CENTRE COLUMN — Navbar-Suspended Hanging 3D ID Badge + Social Icons */}
        <div className="order-1 flex w-full flex-col items-center lg:order-2 lg:col-span-4">
          {/* 1. FIXED ATTACHMENT REEL HOUSING AT UNDERSIDE OF NAVBAR */}
          <div className="relative z-30 flex flex-col items-center">
            <div className="h-2.5 w-8 rounded-b-md border-x border-b border-white/20 bg-gradient-to-b from-zinc-900 to-zinc-800 shadow-md" />
            <div className="relative -mt-0.5 flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-gradient-to-b from-zinc-700 via-zinc-900 to-black shadow-[0_6px_16px_rgba(0,0,0,0.8)]">
              <span className="h-2.5 w-2.5 rounded-full border border-white/30 bg-zinc-950" />
            </div>
          </div>

          {/* 2. PENDULUM STAGE (rotates cleanly from top reel exit point!) */}
          <div
            className="relative -mt-1 flex w-full flex-col items-center"
            style={{ perspective: "1300px" }}
          >
            <div
              ref={pendulumRef}
              className="flex flex-col items-center will-change-transform"
              style={{
                transformOrigin: "50% 0px",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Thin Realistic Dark Lanyard Cord Connected Directly to Clip */}
              <div
                aria-hidden="true"
                className="relative h-10 w-[2.5px] bg-gradient-to-b from-zinc-400 via-zinc-600 to-zinc-400 shadow-[0_0_8px_rgba(0,0,0,0.9)] sm:h-12"
              >
                <span className="absolute inset-y-0 left-0 w-[1px] bg-white/25" />
              </div>

              {/* Transparent Attachment Clip + Strap Connector */}
              <div
                aria-hidden="true"
                className="relative z-20 -mt-0.5 -mb-2.5 flex flex-col items-center"
                style={{ transform: "translateZ(14px)" }}
              >
                <div className="flex h-6 w-10 items-center justify-center rounded-t-lg rounded-b-sm border border-white/30 bg-gradient-to-b from-white/25 via-white/10 to-white/5 shadow-md backdrop-blur-md">
                  <span className="h-1 w-5 rounded-full border border-white/40 bg-gradient-to-r from-zinc-400 via-white to-zinc-400" />
                </div>
                <div className="h-3 w-5 border-x border-white/25 bg-gradient-to-b from-white/20 to-white/10 backdrop-blur-sm" />
                <div className="h-2 w-8 rounded-sm border border-white/30 bg-white/15 backdrop-blur-md" />
              </div>

              {/* Interactive Click-to-Flip Physical ID Badge */}
              <div
                ref={badgeInteractiveRef}
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={
                  isFlipped
                    ? "ID Badge Back Side — Click to flip to front"
                    : "ID Badge Front Side — Click to flip to back"
                }
                onClick={handleFlipBadge}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleFlipBadge();
                  }
                }}
                onPointerEnter={handleBadgePointerEnter}
                onPointerMove={handleBadgePointerMove}
                onPointerLeave={handleBadgePointerLeave}
                className="group relative w-[256px] cursor-pointer focus:outline-none sm:w-[272px]"
                style={{ perspective: "1200px" }}
              >
                {/* 180° Vertical-Axis Flip Wrapper (inside the swinging pendulum!) */}
                <div
                  className="relative w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: `rotateY(${isFlipped ? 180 : 0}deg)`,
                  }}
                >
                  {/* ================= FRONT SIDE OF PHYSICAL BADGE ================= */}
                  <div
                    className="relative w-full rounded-[18px] border border-white/25 bg-gradient-to-br from-white/[0.11] via-[#13151b]/75 to-[#060608]/90 px-[12px] pt-[24px] pb-[12px] backdrop-blur-2xl"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transformStyle: "preserve-3d",
                      boxShadow:
                        "0 36px 85px rgba(0, 0, 0, 0.92), inset 0 1px 0 rgba(255, 255, 255, 0.34), inset 0 -1px 0 rgba(255, 255, 255, 0.12), inset 1px 0 0 rgba(255, 255, 255, 0.16)",
                    }}
                  >
                    {/* Holder Lanyard Slot Cutout */}
                    <div
                      aria-hidden="true"
                      className="mx-auto mb-2.5 h-2 w-12 rounded-full border border-white/25 bg-black/85 shadow-inner"
                    />

                    {/* Inner Dark ID Insert */}
                    <div className="relative overflow-hidden rounded-[10px] border border-white/15 bg-gradient-to-b from-[#14151b] via-[#0c0d11] to-[#08080a] p-3 shadow-[0_8px_22px_rgba(0,0,0,0.85)]">
                      {/* Header */}
                      <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
                        <span className="flex items-center gap-1.5 font-mono text-[8.5px] tracking-[0.24em] text-white/75 uppercase">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#E50914]" />
                          DIGITAL ID
                        </span>
                        <span className="font-mono text-[8.5px] tracking-[0.2em] text-white/50 uppercase">
                          THE DEVELOPER
                        </span>
                      </div>

                      {/* Unaltered Portrait Photo */}
                      <div className="relative aspect-[4/4.35] w-full overflow-hidden rounded-[7px] border border-white/10 bg-black">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={PROFILE_DATA.profilePhoto}
                          alt={PROFILE_DATA.identity.name}
                          className="h-full w-full scale-[1.18] origin-[51%_36%] object-cover object-[51%_68%]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                        />
                      </div>

                      {/* Bottom Printed Details */}
                      <div className="mt-3 flex items-end justify-between border-t border-white/10 pt-2.5">
                        <div>
                          <p className="font-display text-2xl leading-none tracking-[0.12em] text-white uppercase">
                            {PROFILE_DATA.identity.name}
                          </p>
                          <p className="mt-1 font-mono text-[8.5px] tracking-[0.15em] text-white/60 uppercase">
                            B.Tech · Computer Science
                          </p>
                        </div>
                        <span className="font-mono text-[8.5px] tracking-[0.18em] text-[#E50914]">
                          ID-01
                        </span>
                      </div>
                    </div>

                    {/* Front Acrylic Reflection Lens */}
                    <div
                      ref={frontGlareRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[18px]"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 32%, rgba(255, 255, 255, 0.16) 0%, rgba(186, 230, 253, 0.05) 30%, transparent 62%)",
                      }}
                    />
                  </div>

                  {/* ================= BACK SIDE OF PHYSICAL BADGE (MATTE WHITE PVC INSERT) ================= */}
                  <div
                    className="absolute inset-0 w-full rounded-[18px] border border-white/25 bg-gradient-to-br from-white/[0.11] via-[#13151b]/75 to-[#060608]/90 px-[12px] pt-[24px] pb-[12px] backdrop-blur-2xl"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      transformStyle: "preserve-3d",
                      boxShadow:
                        "0 36px 85px rgba(0, 0, 0, 0.92), inset 0 1px 0 rgba(255, 255, 255, 0.34), inset 0 -1px 0 rgba(255, 255, 255, 0.12)",
                    }}
                  >
                    {/* Matching Holder Slot Cutout */}
                    <div
                      aria-hidden="true"
                      className="mx-auto mb-2.5 h-2 w-12 rounded-full border border-white/25 bg-black/85 shadow-inner"
                    />

                    {/* Matte White Plastic Reverse Insert */}
                    <div
                      className="relative flex h-[calc(100%-18px)] flex-col justify-between overflow-hidden rounded-[10px] border border-black/15 bg-[#F4F4F2] p-4 text-[#111114] shadow-inner"
                      style={{
                        backgroundImage:
                          "radial-gradient(rgba(0,0,0,0.035) 1px, transparent 0)",
                        backgroundSize: "10px 10px",
                      }}
                    >
                      {/* Top Strip + Red Accent */}
                      <div>
                        <div className="flex items-center justify-between border-b border-black/10 pb-2">
                          <span className="font-mono text-[8.5px] font-bold tracking-[0.22em] text-black/75 uppercase">
                            ACCESS CREDENTIAL
                          </span>
                          <span className="flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#E50914] font-display text-[11px] leading-none text-white">
                            S
                          </span>
                        </div>

                        {/* QR Matrix + Core Identification */}
                        <div className="mt-4 flex items-center gap-3.5">
                          <div className="rounded border border-black/15 bg-white p-1 shadow-sm">
                            <BadgeQrMatrix />
                          </div>
                          <div>
                            <p className="font-mono text-[8px] tracking-[0.2em] text-black/50 uppercase">
                              HOLDER
                            </p>
                            <p className="font-display text-2xl leading-none tracking-[0.08em] text-[#111114] uppercase">
                              {PROFILE_DATA.identity.name}
                            </p>
                            <p className="mt-1 font-mono text-[8px] tracking-[0.14em] text-[#E50914] uppercase">
                              CGPA · {PROFILE_DATA.identity.currentCgpa}
                            </p>
                          </div>
                        </div>

                        {/* Minimal Factual Metadata Lines */}
                        <div className="mt-4 space-y-2 border-t border-black/10 pt-3 text-left">
                          <div>
                            <p className="font-mono text-[7.5px] tracking-[0.2em] text-black/45 uppercase">
                              INSTITUTION
                            </p>
                            <p className="text-[11px] font-semibold text-black/85">
                              {PROFILE_DATA.identity.institution}
                            </p>
                          </div>
                          <div>
                            <p className="font-mono text-[7.5px] tracking-[0.2em] text-black/45 uppercase">
                              PROGRAM
                            </p>
                            <p className="text-[11px] font-semibold text-black/85">
                              {PROFILE_DATA.identity.program}
                            </p>
                          </div>
                          <div>
                            <p className="font-mono text-[7.5px] tracking-[0.2em] text-black/45 uppercase">
                              EMAIL
                            </p>
                            <p className="truncate font-mono text-[10px] text-black/80">
                              {PROFILE_DATA.contact.email}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Physical Magnetic Stripe & Serial Footer */}
                      <div className="mt-3 pt-2">
                        <div className="h-4 w-full rounded-[2px] bg-[#16161a]" />
                        <div className="mt-1.5 flex items-center justify-between font-mono text-[8px] tracking-[0.2em] text-black/50 uppercase">
                          <span>THE DEVELOPER</span>
                          <span>ID-01</span>
                        </div>
                      </div>
                    </div>

                    {/* Back Acrylic Reflection Lens */}
                    <div
                      ref={backGlareRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[18px]"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 32%, rgba(255, 255, 255, 0.16) 0%, rgba(186, 230, 253, 0.05) 30%, transparent 62%)",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. AUTHENTIC BRAND-COLORED GLASS SOCIAL TILES DIRECTLY BELOW BADGE */}
          {availableSocials.length > 0 && (
            <div
              className="mt-6 flex items-center justify-center gap-4"
              aria-label="Social Media Profiles"
            >
              {availableSocials.map((tile, idx) => {
                const isHovered = hoveredTileId === tile.id;
                const isMailto = tile.href?.startsWith("mailto:") ?? false;
                return (
                  <a
                    key={tile.id}
                    href={tile.href}
                    target={isMailto ? undefined : "_blank"}
                    rel={isMailto ? undefined : "noopener noreferrer"}
                    aria-label={tile.label}
                    title={tile.label}
                    onMouseEnter={() => setHoveredTileId(tile.id)}
                    onMouseLeave={() => setHoveredTileId(null)}
                    className="focus:outline-none"
                  >
                    <motion.div
                      whileHover={
                        reducedMotion
                          ? undefined
                          : {
                              y: -4,
                              scale: 1.07,
                              rotateX: 10,
                              rotateY: idx % 2 === 0 ? -10 : 10,
                            }
                      }
                      style={{
                        transformStyle: "preserve-3d",
                        boxShadow: isHovered
                          ? `0 14px 30px ${tile.glowColor}, inset 0 1px 0 rgba(255,255,255,0.38)`
                          : "0 12px 26px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.22)",
                      }}
                      className={`relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-xl transition-all duration-300 ${tile.borderHover}`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 right-2.5 left-2.5 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent"
                      />
                      {tile.icon}
                    </motion.div>
                  </a>
                );
              })}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN — Strictly Aligned Editorial Achievements List */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="order-3 w-full lg:order-3 lg:col-span-4 lg:pt-[92px]"
        >
          <h2 className="mb-4 font-display text-2xl tracking-[0.14em] text-white uppercase">
            ACHIEVEMENTS
          </h2>
          <div className="w-full divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {PROFILE_DATA.achievements.map((item) => {
              const hasCert = isValidUrl(item.certificateUrl);
              return (
                <div key={item.id} className="w-full py-3.5 text-left">
                  <h3 className="max-w-[32ch] text-[14.5px] leading-snug font-semibold tracking-wide text-white">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-normal tracking-wide text-white/55">
                    {item.venue}
                  </p>

                  <p className="mt-1.5 font-mono text-[10px] leading-none tracking-[0.16em] text-[#E50914] uppercase">
                    {item.result}
                  </p>

                  {hasCert && (
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.2em] text-white/75 uppercase transition-colors hover:text-white"
                    >
                      <span>VIEW CERTIFICATE</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
