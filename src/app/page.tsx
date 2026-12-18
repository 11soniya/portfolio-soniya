"use client";

import React, { useRef, useState } from "react";
import { useSeriesStore } from "@/store/useSeriesStore";
import { TopNav } from "@/components/navigation/TopNav";
import { OpeningSequence } from "@/components/netflix/OpeningSequence";
import { HeroLanding } from "@/components/netflix/HeroLanding";
import { MoreInfoModal } from "@/components/netflix/MoreInfoModal";
import { ResumeAndContactModals } from "@/components/netflix/ResumeAndContactModals";
import { CinematicPlayer } from "@/components/player/CinematicPlayer";
import { EngineeringArchive } from "@/components/projects/EngineeringArchive";
import { AboutIdentitySection } from "@/components/netflix/AboutIdentitySection";

export default function HomePage() {
  const viewMode = useSeriesStore((s) => s.viewMode);
  const hasStartedOnce = useSeriesStore((s) => s.hasStartedOnce);
  const [introFinished, setIntroFinished] = useState(hasStartedOnce);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const setViewMode = useSeriesStore((s) => s.setViewMode);
  const setShowResumeModal = useSeriesStore((s) => s.setShowResumeModal);
  const setShowContactModal = useSeriesStore((s) => s.setShowContactModal);

  const focusEpisodes = () => {
    carouselRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="relative min-h-screen bg-[#080808] text-white">
      {!introFinished && viewMode === "home" && (
        <OpeningSequence onComplete={() => setIntroFinished(true)} />
      )}

      {viewMode !== "watch" && <TopNav onFocusEpisodes={focusEpisodes} />}

      {viewMode === "home" && (
        <>
          <HeroLanding carouselRef={carouselRef} />

          <footer className="border-t border-white/10 bg-[#080808] px-5 py-12 text-white sm:px-10">
            <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-6">
              <div>
                <p className="font-display text-2xl tracking-[0.14em] text-white">
                  THE DEVELOPER
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.2em] text-white/45">
                  AN INTERACTIVE ORIGINAL SERIES • SONIYA
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 font-mono text-xs tracking-wider text-white/65">
                <button
                  onClick={() => {
                    setViewMode("archive");
                    window.scrollTo({ top: 0, behavior: "auto" });
                  }}
                  className="transition hover:text-white"
                >
                  PROJECTS
                </button>
                <button
                  onClick={() => setShowResumeModal(true)}
                  className="transition hover:text-white"
                >
                  RESUME
                </button>
                <button
                  onClick={() => setShowContactModal(true)}
                  className="transition hover:text-white"
                >
                  CONTACT
                </button>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  className="transition hover:text-[#E50914]"
                >
                  TOP ↑
                </button>
              </div>
            </div>
          </footer>
        </>
      )}

      {viewMode === "archive" && <EngineeringArchive />}

      {viewMode === "about" && <AboutIdentitySection />}

      {viewMode === "watch" && <CinematicPlayer />}

      <MoreInfoModal />
      <ResumeAndContactModals />
    </main>
  );
}
