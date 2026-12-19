"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface OpeningSequenceProps {
  onComplete: () => void;
}

export function OpeningSequence({ onComplete }: OpeningSequenceProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const line1Ref = useRef<HTMLDivElement | null>(null);
  const line2Ref = useRef<HTMLDivElement | null>(null);
  const line3Ref = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      if (line1Ref.current) {
        line1Ref.current.style.opacity = "1";
        line1Ref.current.style.visibility = "visible";
      }
      const timer = setTimeout(onComplete, 900);
      return () => clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      gsap.set([line1Ref.current, line2Ref.current, line3Ref.current], {
        autoAlpha: 0,
        y: 28,
        scale: 0.96,
      });

      tl.to(barRef.current, {
        scaleX: 1,
        duration: 0.9,
        ease: "power3.out",
      })
        .to(line1Ref.current, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          ease: "power3.out",
        })
        .to(line1Ref.current, {
          autoAlpha: 0,
          y: -18,
          duration: 0.5,
          delay: 0.95,
          ease: "power2.in",
        })
        .to(line2Ref.current, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: "power3.out",
        })
        .to(line2Ref.current, {
          autoAlpha: 0,
          y: -18,
          duration: 0.45,
          delay: 0.95,
          ease: "power2.in",
        })
        .to(line3Ref.current, {
          autoAlpha: 1,
          y: 0,
          scale: 1.04,
          duration: 0.75,
          ease: "power3.out",
        })
        .to(containerRef.current, {
          autoAlpha: 0,
          duration: 0.7,
          delay: 0.85,
          ease: "power2.inOut",
        });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#080808] px-6 text-center"
    >
      <div
        ref={barRef}
        className="mb-8 h-[2px] w-24 origin-center scale-x-0 bg-[#E50914] shadow-[0_0_24px_#E50914]"
      />

      <div className="relative flex h-32 w-full max-w-3xl items-center justify-center">
        <div
          ref={line1Ref}
          className="invisible absolute inset-0 flex flex-col items-center justify-center opacity-0"
        >
          <p className="font-display text-4xl tracking-[0.14em] text-white sm:text-6xl md:text-7xl">
            HI, I&apos;M SONIYA.
          </p>
        </div>

        <div
          ref={line2Ref}
          className="invisible absolute inset-0 flex flex-col items-center justify-center opacity-0"
        >
          <p className="font-kinetic text-2xl font-extrabold tracking-tight text-white/95 sm:text-4xl md:text-5xl">
            LOOKING FOR A PORTFOLIO?
          </p>
        </div>

        <div
          ref={line3Ref}
          className="invisible absolute inset-0 flex flex-col items-center justify-center opacity-0"
        >
          <p className="font-display text-4xl tracking-[0.16em] text-[#E50914] sm:text-6xl md:text-7xl">
            LET&apos;S WATCH TOGETHER.
          </p>
        </div>
      </div>

      <button
        onClick={onComplete}
        className="mt-14 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-[11px] font-semibold tracking-[0.25em] text-[#A0A0A0] transition hover:border-white/40 hover:text-white"
      >
        SKIP INTRO →
      </button>
    </div>
  );
}
