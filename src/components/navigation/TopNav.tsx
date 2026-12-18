"use client";

import React, { useEffect, useState } from "react";
import { useSeriesStore } from "@/store/useSeriesStore";
import { EPISODES_DATA } from "@/data/episodesData";

interface TopNavProps {
  onFocusEpisodes?: () => void;
}

export function TopNav({ onFocusEpisodes }: TopNavProps) {
  const [scrolled, setScrolled] = useState(false);

  const viewMode = useSeriesStore((s) => s.viewMode);
  const hasStartedOnce = useSeriesStore((s) => s.hasStartedOnce);
  const currentEpisodeId = useSeriesStore((s) => s.currentEpisodeId);
  const setViewMode = useSeriesStore((s) => s.setViewMode);
  const resumeWatching = useSeriesStore((s) => s.resumeWatching);
  const setShowMoreInfo = useSeriesStore((s) => s.setShowMoreInfo);
  const setShowResumeModal = useSeriesStore((s) => s.setShowResumeModal);

  const currentEp = EPISODES_DATA[currentEpisodeId];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navBg = scrolled
    ? "bg-black/90 backdrop-blur-md border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
    : "bg-gradient-to-b from-black/75 via-black/25 to-transparent border-b border-transparent";

  const openProjectsView = () => {
    setViewMode("archive");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const openAboutView = () => {
    setViewMode("about");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="mx-auto flex max-w-[1480px] items-center justify-between px-5 py-3.5 sm:px-10 sm:py-4">
        {/* Left: Small Original S Logo + THE DEVELOPER + Navigation */}
        <div className="flex items-center gap-8 lg:gap-10">
          <button
            onClick={() => {
              setViewMode("home");
              if (typeof window !== "undefined") {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
            aria-label="THE DEVELOPER Home"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-[4px] bg-[#E50914] font-display text-xl leading-none tracking-wider text-white transition-transform duration-200 group-hover:scale-105">
              S
            </span>
            <span className="font-display text-lg tracking-[0.18em] text-white sm:text-xl">
              THE DEVELOPER
            </span>
          </button>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            <button
              onClick={() => {
                setViewMode("home");
                if (typeof window !== "undefined") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className={`text-[13px] font-medium tracking-wide transition-colors ${
                viewMode === "home"
                  ? "font-semibold text-white"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => {
                if (viewMode !== "home") {
                  setViewMode("home");
                  setTimeout(() => onFocusEpisodes?.(), 100);
                } else {
                  onFocusEpisodes?.();
                }
              }}
              className="text-[13px] font-medium tracking-wide text-white/70 transition-colors hover:text-white"
            >
              Episodes
            </button>
            <button
              onClick={openProjectsView}
              className={`text-[13px] font-medium tracking-wide transition-colors ${
                viewMode === "archive"
                  ? "font-semibold text-white"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Projects
            </button>
            <button
              onClick={openAboutView}
              className={`text-[13px] font-medium tracking-wide transition-colors ${
                viewMode === "about"
                  ? "font-semibold text-white"
                  : "text-white/70 hover:text-white"
              }`}
            >
              About
            </button>
            <button
              onClick={() => setShowResumeModal(true)}
              className="text-[13px] font-medium tracking-wide text-white/70 transition-colors hover:text-white"
            >
              Resume
            </button>
          </nav>
        </div>

        {/* Right: Continue Cue + Profile Mark */}
        <div className="flex items-center gap-4">
          {hasStartedOnce && viewMode === "home" && (
            <button
              onClick={resumeWatching}
              className="hidden text-xs font-medium tracking-wide text-white/80 transition hover:text-white sm:inline-block"
            >
              Continue:{" "}
              <span className="font-semibold text-[#E50914]">
                {currentEp.shortTitle}
              </span>
            </button>
          )}
          <button
            onClick={() => setShowMoreInfo(true)}
            className="flex h-7 w-7 items-center justify-center rounded-[4px] bg-gradient-to-br from-[#E50914] to-rose-900 font-mono text-[11px] font-bold text-white transition hover:opacity-90"
            title="About Soniya"
            aria-label="About Soniya"
          >
            SO
          </button>
        </div>
      </div>

      {/* Compact Mobile Navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="flex items-center justify-center gap-5 px-4 pb-2.5 text-[11px] font-medium text-white/75 md:hidden"
      >
        <button
          onClick={() => setViewMode("home")}
          className={viewMode === "home" ? "font-semibold text-white" : ""}
        >
          Home
        </button>
        <button
          onClick={() => {
            setViewMode("home");
            setTimeout(() => onFocusEpisodes?.(), 100);
          }}
        >
          Episodes
        </button>
        <button
          onClick={openProjectsView}
          className={viewMode === "archive" ? "font-semibold text-white" : ""}
        >
          Projects
        </button>
        <button
          onClick={openAboutView}
          className={viewMode === "about" ? "font-semibold text-white" : ""}
        >
          About
        </button>
        <button onClick={() => setShowResumeModal(true)}>Resume</button>
      </nav>
    </header>
  );
}
