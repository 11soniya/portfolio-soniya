"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { EpisodeId, SceneDefinition } from "@/data/types";
import { PrequelEpisode } from "@/episodes/prequel/PrequelEpisode";
import { Semester01Episode } from "@/episodes/semester-01/Semester01Episode";
import { Semester02Episode } from "@/episodes/semester-02/Semester02Episode";
import { Semester03Episode } from "@/episodes/semester-03/Semester03Episode";
import { Semester04Episode } from "@/episodes/semester-04/Semester04Episode";
import { Semester05Episode } from "@/episodes/semester-05/Semester05Episode";
import { FinaleEpisode } from "@/episodes/finale/FinaleEpisode";

interface SceneRendererProps {
  episodeId: EpisodeId;
  scene: SceneDefinition;
  sceneIndex: number;
  isPlaying: boolean;
}

export function SceneRenderer({
  episodeId,
  scene,
  isPlaying,
}: SceneRendererProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!wrapperRef.current) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const transition = scene.transition ?? "fade-black";
      if (transition === "whip") {
        gsap.fromTo(
          wrapperRef.current,
          { xPercent: 18, opacity: 0.25, skewX: -4 },
          {
            xPercent: 0,
            opacity: 1,
            skewX: 0,
            duration: 0.42,
            ease: "power3.out",
          }
        );
      } else if (transition === "zoom-punch") {
        gsap.fromTo(
          wrapperRef.current,
          { scale: 1.12, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.52, ease: "expo.out" }
        );
      } else if (transition === "rewind") {
        gsap.fromTo(
          wrapperRef.current,
          { scale: 0.92, filter: "contrast(1.4) saturate(0.4)", opacity: 0.3 },
          {
            scale: 1,
            filter: "contrast(1) saturate(1)",
            opacity: 1,
            duration: 0.65,
            ease: "power2.out",
          }
        );
      } else if (transition === "fade-black") {
        gsap.fromTo(
          wrapperRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.65, ease: "power2.out" }
        );
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, [episodeId, scene.id, scene.transition]);

  return (
    <div ref={wrapperRef} key={scene.id} className="relative h-full w-full">
      {episodeId === "prequel" && (
        <PrequelEpisode scene={scene} isPlaying={isPlaying} />
      )}
      {episodeId === "semester-01" && (
        <Semester01Episode scene={scene} isPlaying={isPlaying} />
      )}
      {episodeId === "semester-02" && (
        <Semester02Episode scene={scene} isPlaying={isPlaying} />
      )}
      {episodeId === "semester-03" && (
        <Semester03Episode scene={scene} isPlaying={isPlaying} />
      )}
      {episodeId === "semester-04" && (
        <Semester04Episode scene={scene} isPlaying={isPlaying} />
      )}
      {episodeId === "semester-05" && (
        <Semester05Episode scene={scene} isPlaying={isPlaying} />
      )}
      {episodeId === "finale" && (
        <FinaleEpisode scene={scene} isPlaying={isPlaying} />
      )}
      <div className="vignette-overlay absolute inset-0" />
    </div>
  );
}
