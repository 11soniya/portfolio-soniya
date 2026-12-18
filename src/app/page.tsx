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

export default function HomePage() {
  const viewMode = useSeriesStore((s) => s.viewMode);
  const hasStartedOnce = useSeriesStore((s) => s.hasStartedOnce);
  const [introFinished, setIntroFinished] = useState(hasStartedOnce);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const focusEpisodes = () => {
    carouselRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="relative min-h-screen bg-[#080808] text-white">
      {!introFinished && viewMode === "home" && (
        <OpeningSequence onComplete={() => setIntroFinished(true)} />
      )}

      {viewMode !== "watch" && <TopNav onFocusEpisodes={focusEpisodes} />}

      {viewMode === "home" && <HeroLanding carouselRef={carouselRef} />}

      {viewMode === "archive" && <EngineeringArchive />}

      {viewMode === "watch" && <CinematicPlayer />}

      <MoreInfoModal />
      <ResumeAndContactModals />
    </main>
  );
}
