"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";

interface SocialTileSpec {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
}

function LinkedInBrandLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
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
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#FFFFFF"
        d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"
      />
    </svg>
  );
}

function InstagramBrandLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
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
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" aria-hidden="true">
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
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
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

  const [isFlipped, setIsFlipped] = useState(false);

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

      const breezeZ =
        (Math.sin(t * 0.72) * 2.25 + Math.sin(t * 0.31) * 0.95) * ampScale;
      const breezeY =
        (Math.sin(t * 0.52) * 4.4 + Math.cos(t * 0.24) * 1.4) * ampScale;
      const breezeX = Math.cos(t * 0.62) * 1.3 * ampScale;

      const restZ = p.hovering ? p.targetZ : breezeZ;
      const restY = p.hovering ? p.targetY : breezeY;
      const restX = p.hovering ? p.targetX : breezeX;

      p.vz = (p.vz + (restZ - p.z) * 10.5 * dt) * Math.exp(-1.8 * dt);
      p.z += p.vz * dt;

      p.vy = (p.vy + (restY - p.y) * 13.5 * dt) * Math.exp(-2.6 * dt);
      p.y += p.vy * dt;

      p.vx = (p.vx + (restX - p.x) * 14.0 * dt) * Math.exp(-2.8 * dt);
      p.x += p.vx * dt;

      if (pendulumRef.current) {
        pendulumRef.current.style.transform = `rotateZ(${p.z.toFixed(
          3
        )}deg) rotateY(${p.y.toFixed(3)}deg) rotateX(${p.x.toFixed(3)}deg)`;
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

    const impulse = Math.max(-18, Math.min(18, dx * 0.48));
    physics.current.vz -= impulse;
    physics.current.vy += impulse * 1.35;

    physics.current.targetZ = (0.5 - px) * 6.2;
    physics.current.targetY = (px - 0.5) * 18;
    physics.current.targetX = (0.5 - py) * 9;
  };

  const handleBadgePointerLeave = () => {
    physics.current.hovering = false;
    physics.current.targetZ = 0;
    physics.current.targetY = 0;
    physics.current.targetX = 0;
  };

  const handleFlipBadge = () => {
    setIsFlipped((prev) => !prev);
    if (!reducedMotion) {
      physics.current.vz += 14;
      physics.current.vy += 28;
    }
  };

  const emailHref = PROFILE_DATA.contact.email
    ? `mailto:${PROFILE_DATA.contact.email}`
    : "";

  const allSocialPlatforms: SocialTileSpec[] = [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: PROFILE_DATA.contact.linkedin,
      icon: <LinkedInBrandLogo />,
    },
    {
      id: "github",
      label: "GitHub",
      href: PROFILE_DATA.contact.github,
      icon: <GitHubBrandLogo />,
    },
    {
      id: "gmail",
      label: "Gmail",
      href: emailHref,
      icon: <GmailBrandLogo />,
    },
    {
      id: "instagram",
      label: "Instagram",
      href: PROFILE_DATA.contact.instagram,
      icon: <InstagramBrandLogo />,
    },
    {
      id: "x",
      label: "X",
      href: PROFILE_DATA.contact.x,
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
      className="relative min-h-screen w-full overflow-hidden bg-[#080808] px-4 pt-[82px] pb-16 text-white sm:px-8 md:pt-[76px]"
    >
      {/* ONE UNIFIED ART-DIRECTED POSTER CANVAS (Red Surface + Interlocking Black Zones + Central ID Anchor) */}
      <div className="relative mx-auto w-full max-w-[1380px] overflow-hidden rounded-[26px] border-[3px] border-white/85 bg-[#DF2600] p-5 sm:p-7 lg:p-9">
        {/* Shared Architectural Structural Grid Lines & Connecting Stems (Desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[52px] hidden h-[2px] bg-white/80 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[52px] bottom-0 left-1/2 hidden w-[2px] -translate-x-1/2 bg-[#080808]/20 lg:block"
        />

        <div className="relative z-10 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-[minmax(0,1fr)_288px_minmax(0,1fr)] lg:gap-8">
          {/* LEFT ZONE — Oversized Title on Red + Interlocking Black Profile Dossier */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 flex flex-col justify-between lg:order-1 lg:pt-8"
          >
            {/* Large Condensed White Display Title Directly on the Red Field */}
            <div className="relative">
              <div className="flex items-end justify-between gap-4">
                <h2 className="font-display text-[62px] leading-[0.82] tracking-[0.02em] text-white uppercase sm:text-[76px] xl:text-[88px]">
                  ABOUT
                  <br />
                  <span className="text-[#0A0A0C]">ME</span>
                </h2>
                <span className="mb-1 hidden rounded-full bg-[#0A0A0C] px-3.5 py-1 text-[11px] font-bold tracking-[0.12em] text-white uppercase sm:inline-flex">
                  Profile
                </span>
              </div>
              <div
                aria-hidden="true"
                className="mt-4 h-[3px] w-full bg-[#0A0A0C]"
              />
            </div>

            {/* Interlocking Deep-Black Editorial Profile Inset */}
            <div className="mt-6 flex flex-1 flex-col justify-between rounded-[20px] border-2 border-[#080808] bg-[#0A0A0C] p-6 sm:p-7">
              {/* Lead Identity Row: Name & Age */}
              <div className="flex items-end justify-between gap-4 border-b border-white/[0.1] pb-5">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-neutral-400 uppercase">
                    Name
                  </p>
                  <p className="mt-1 text-2xl leading-none font-bold tracking-tight text-white sm:text-[28px]">
                    {PROFILE_DATA.identity.name}
                  </p>
                </div>

                <div className="rounded-full border border-white/[0.12] bg-[#141418] px-3.5 py-1.5 text-right">
                  <span className="text-[11px] font-semibold tracking-[0.1em] text-neutral-400 uppercase">
                    Age{" "}
                  </span>
                  <span className="ml-1 text-sm font-bold text-white">
                    {PROFILE_DATA.identity.age}
                  </span>
                </div>
              </div>

              {/* Academic Track: Degree & Program */}
              <div className="space-y-5 py-6">
                <div className="border-l-2 border-[#DF2600] pl-4">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-neutral-400 uppercase">
                    Degree
                  </p>
                  <p className="mt-1 text-[17px] leading-snug font-semibold text-white">
                    {PROFILE_DATA.identity.degree}
                  </p>
                </div>

                <div className="border-l-2 border-white/25 pl-4">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-neutral-400 uppercase">
                    Program
                  </p>
                  <p className="mt-1 text-[17px] leading-snug font-semibold text-white">
                    {PROFILE_DATA.identity.program}
                  </p>
                </div>
              </div>

              {/* Standing Metric Highlight */}
              <div className="flex items-baseline justify-between gap-4 rounded-[14px] border border-white/[0.1] bg-[#121216] px-5 py-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-neutral-400 uppercase">
                    Current CGPA
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    {PROFILE_DATA.identity.institution}
                  </p>
                </div>
                <p className="border-b-2 border-[#DF2600] pb-1 text-[36px] leading-none font-extrabold tracking-tight text-white">
                  {PROFILE_DATA.identity.currentCgpa}
                </p>
              </div>
            </div>
          </motion.div>

          {/* CENTRE VISUAL ANCHOR — Integrated Header Pill + Hanging Physical ID Badge + Social Dock */}
          <div className="order-1 flex w-full flex-col items-center justify-between lg:order-2 lg:w-[288px]">
            {/* Top Integrated Pill Anchor Connected to Poster Rail */}
            <div className="relative z-30 flex flex-col items-center">
              <div className="flex items-center gap-2 rounded-full border-2 border-white/90 bg-[#0A0A0C] px-5 py-1.5 shadow-[0_8px_20px_rgba(0,0,0,0.45)]">
                <span className="h-2 w-2 rounded-full bg-[#DF2600]" />
                <span className="text-[11px] font-bold tracking-[0.18em] text-white uppercase">
                  Digital ID
                </span>
              </div>
              <div className="h-2 w-7 rounded-b-sm border-x border-b border-white/25 bg-[#161618]" />
              <div className="relative -mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-white/30 bg-[#1a1a1d]">
                <span className="h-2 w-2 rounded-full border border-white/35 bg-[#080808]" />
              </div>
            </div>

            {/* PENDULUM STAGE (rotates cleanly from top reel exit point, overlapping red & dark zones) */}
            <div
              className="relative z-20 -mt-1 flex w-full flex-col items-center"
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
                {/* Crisp Solid Lanyard Cord */}
                <div
                  aria-hidden="true"
                  className="relative h-8 w-[2.5px] bg-[#0A0A0C] sm:h-10"
                />

                {/* Crisp Matte Attachment Clip & Connector */}
                <div
                  aria-hidden="true"
                  className="relative z-20 -mt-0.5 -mb-2.5 flex flex-col items-center"
                  style={{ transform: "translateZ(14px)" }}
                >
                  <div className="flex h-6 w-10 items-center justify-center rounded-t-md rounded-b-xs border border-white/30 bg-[#1d1d21]">
                    <span className="h-1 w-5 rounded-full bg-neutral-300" />
                  </div>
                  <div className="h-3 w-5 border-x border-white/25 bg-[#161619]" />
                  <div className="h-2 w-8 rounded-xs border border-white/30 bg-[#222226]" />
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
                  {/* 180° Vertical-Axis Flip Wrapper */}
                  <div
                    className="relative w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transformStyle: "preserve-3d",
                      transform: `rotateY(${isFlipped ? 180 : 0}deg)`,
                    }}
                  >
                    {/* ================= FRONT SIDE OF PHYSICAL BADGE ================= */}
                    <div
                      className="relative w-full rounded-[16px] border-2 border-[#080808] bg-[#141416] px-[12px] pt-[22px] pb-[12px] shadow-[0_24px_50px_rgba(0,0,0,0.65)]"
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transformStyle: "preserve-3d",
                      }}
                    >
                      {/* Holder Lanyard Slot Cutout */}
                      <div
                        aria-hidden="true"
                        className="mx-auto mb-2.5 h-2 w-12 rounded-full border border-white/25 bg-[#080808]"
                      />

                      {/* Crisp Solid Matte Black ID Insert */}
                      <div className="relative overflow-hidden rounded-[10px] border border-white/[0.16] bg-[#000000] p-3">
                        {/* Header */}
                        <div className="mb-2.5 flex items-center justify-between border-b border-white/[0.12] pb-2">
                          <span className="flex items-center gap-1.5 font-mono text-[8.5px] font-bold tracking-[0.22em] text-white uppercase">
                            <span className="h-1.5 w-1.5 bg-[#DF2600]" />
                            DIGITAL ID
                          </span>
                          <span className="font-mono text-[8.5px] tracking-[0.18em] text-neutral-400 uppercase">
                            THE DEVELOPER
                          </span>
                        </div>

                        {/* Crisp Unaltered Portrait Photo */}
                        <div className="relative aspect-[4/4.35] w-full overflow-hidden rounded-[6px] border border-white/[0.18] bg-black">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={PROFILE_DATA.profilePhoto}
                            alt={PROFILE_DATA.identity.name}
                            className="h-full w-full scale-[1.18] origin-[51%_36%] object-cover object-[51%_68%] contrast-[1.03]"
                          />
                        </div>

                        {/* Bottom Printed Details */}
                        <div className="mt-3 flex items-end justify-between border-t border-white/[0.12] pt-2.5">
                          <div>
                            <p className="font-display text-2xl leading-none tracking-[0.1em] text-white uppercase">
                              {PROFILE_DATA.identity.name}
                            </p>
                            <p className="mt-1 font-mono text-[8.5px] tracking-[0.14em] text-neutral-300 uppercase">
                              B.Tech · Computer Science
                            </p>
                          </div>
                          <span className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#DF2600]">
                            ID-01
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* ================= BACK SIDE OF PHYSICAL BADGE (MATTE WHITE PVC INSERT) ================= */}
                    <div
                      className="absolute inset-0 w-full rounded-[16px] border-2 border-[#080808] bg-[#141416] px-[12px] pt-[22px] pb-[12px] shadow-[0_24px_50px_rgba(0,0,0,0.65)]"
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                        transformStyle: "preserve-3d",
                      }}
                    >
                      {/* Matching Holder Slot Cutout */}
                      <div
                        aria-hidden="true"
                        className="mx-auto mb-2.5 h-2 w-12 rounded-full border border-white/25 bg-[#080808]"
                      />

                      {/* Crisp Solid Matte White Reverse Insert */}
                      <div className="relative flex h-[calc(100%-18px)] flex-col justify-between overflow-hidden rounded-[10px] border border-black/15 bg-[#F5F5F3] p-4 text-[#0B0B0D]">
                        <div>
                          <div className="flex items-center justify-between border-b border-black/15 pb-2">
                            <span className="font-mono text-[8.5px] font-bold tracking-[0.2em] text-black uppercase">
                              ACCESS CREDENTIAL
                            </span>
                            <span className="flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#DF2600] font-display text-[11px] leading-none text-white">
                              S
                            </span>
                          </div>

                          {/* QR Matrix + Core Identification */}
                          <div className="mt-4 flex items-center gap-3.5">
                            <div className="rounded border border-black/20 bg-white p-1">
                              <BadgeQrMatrix />
                            </div>
                            <div>
                              <p className="font-mono text-[8px] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                                HOLDER
                              </p>
                              <p className="font-display text-2xl leading-none tracking-[0.08em] text-[#0B0B0D] uppercase">
                                {PROFILE_DATA.identity.name}
                              </p>
                              <p className="mt-1 font-mono text-[8.5px] font-bold tracking-[0.14em] text-[#DF2600] uppercase">
                                CGPA · {PROFILE_DATA.identity.currentCgpa}
                              </p>
                            </div>
                          </div>

                          {/* Clean Factual Metadata Lines */}
                          <div className="mt-4 space-y-2 border-t border-black/15 pt-3 text-left">
                            <div>
                              <p className="font-mono text-[7.5px] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                                INSTITUTION
                              </p>
                              <p className="text-[11px] font-bold text-[#0B0B0D]">
                                {PROFILE_DATA.identity.institution}
                              </p>
                            </div>
                            <div>
                              <p className="font-mono text-[7.5px] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                                PROGRAM
                              </p>
                              <p className="text-[11px] font-bold text-[#0B0B0D]">
                                {PROFILE_DATA.identity.program}
                              </p>
                            </div>
                            <div>
                              <p className="font-mono text-[7.5px] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                                EMAIL
                              </p>
                              <p className="truncate font-mono text-[10px] font-medium text-neutral-800">
                                {PROFILE_DATA.contact.email}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Physical Magnetic Stripe & Serial Footer */}
                        <div className="mt-3 pt-2">
                          <div className="h-4 w-full rounded-[2px] bg-[#111113]" />
                          <div className="mt-1.5 flex items-center justify-between font-mono text-[8px] font-bold tracking-[0.2em] text-neutral-600 uppercase">
                            <span>THE DEVELOPER</span>
                            <span>ID-01</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Integrated Dark Pill Social Dock Directly Below Badge */}
            {availableSocials.length > 0 && (
              <div
                className="relative z-20 mt-6 inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#080808] bg-[#0A0A0C] px-4 py-2"
                aria-label="Social Media Profiles"
              >
                {availableSocials.map((tile) => {
                  const isMailto = tile.href?.startsWith("mailto:") ?? false;
                  return (
                    <a
                      key={tile.id}
                      href={tile.href}
                      target={isMailto ? undefined : "_blank"}
                      rel={isMailto ? undefined : "noopener noreferrer"}
                      aria-label={tile.label}
                      title={tile.label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-[#141418] transition-colors duration-200 hover:border-[#DF2600] hover:bg-[#1f1f24] focus:outline-none focus-visible:border-[#DF2600]"
                    >
                      {tile.icon}
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT ZONE — Oversized Title on Red + Interlocking Black Recognition Timeline */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="order-3 flex flex-col justify-between lg:order-3 lg:pt-8"
          >
            {/* Large Condensed Display Heading Directly on the Red Field */}
            <div className="relative">
              <div className="flex items-end justify-between gap-4">
                <h2 className="font-display text-[44px] leading-[0.86] tracking-[0.03em] text-white uppercase sm:text-[52px] xl:text-[58px]">
                  ACHIEVEMENTS
                </h2>
                <span className="mb-1 hidden rounded-full bg-[#0A0A0C] px-3.5 py-1 text-[11px] font-bold tracking-[0.12em] text-white uppercase sm:inline-flex">
                  Record
                </span>
              </div>
              <div
                aria-hidden="true"
                className="mt-4 h-[3px] w-full bg-[#0A0A0C]"
              />
            </div>

            {/* Interlocking Deep-Black Curated Recognition Timeline */}
            <div className="mt-6 flex flex-1 flex-col justify-between rounded-[20px] border-2 border-[#080808] bg-[#0A0A0C] p-6 sm:p-7">
              <div className="relative flex flex-1 flex-col justify-between space-y-4 pl-5">
                {/* Continuous Vertical Timeline Rail */}
                <div
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-[5px] w-[2px] bg-white/[0.12]"
                />

                {PROFILE_DATA.achievements.map((item, idx) => {
                  const hasCert = isValidUrl(item.certificateUrl);
                  return (
                    <div
                      key={item.id}
                      className={`relative text-left ${
                        idx < PROFILE_DATA.achievements.length - 1
                          ? "border-b border-white/[0.08] pb-3.5"
                          : ""
                      }`}
                    >
                      {/* Timeline Node */}
                      <span
                        aria-hidden="true"
                        className="absolute top-[6px] -left-[19px] h-2.5 w-2.5 rounded-full border-2 border-[#0A0A0C] bg-[#DF2600]"
                      />

                      <h3 className="text-[14.5px] leading-snug font-bold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-0.5 text-[12.5px] leading-snug text-neutral-400">
                        {item.venue}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                        <span className="inline-flex items-center rounded-full bg-[#DF2600] px-2.5 py-0.5 text-[11px] leading-tight font-bold tracking-[0.03em] text-white">
                          {item.result}
                        </span>

                        {hasCert && (
                          <a
                            href={item.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group ml-auto inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold text-white underline decoration-white/35 underline-offset-4 transition-colors hover:text-[#DF2600] hover:decoration-[#DF2600]"
                          >
                            <span>View Certificate</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#DF2600] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
