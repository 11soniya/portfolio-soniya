"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Captions,
  ChevronLeft,
  ChevronRight,
  FolderGit2,
  Layers,
  Maximize2,
  Minimize2,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { EPISODES_DATA, EPISODES_ORDER } from "@/data/episodesData";
import { useSeriesStore } from "@/store/useSeriesStore";
import { useAudioEngine } from "@/hooks/useAudioEngine";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { SceneRenderer } from "./SceneRenderer";
import { EpisodeSelectorOverlay } from "./EpisodeSelectorOverlay";

export function CinematicPlayer() {
  const playerRootRef = useRef<HTMLDivElement | null>(null);
  const [hudVisible, setHudVisible] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentEpisodeId = useSeriesStore((s) => s.currentEpisodeId);
  const currentSceneIndex = useSeriesStore((s) => s.currentSceneIndex);
  const isPlaying = useSeriesStore((s) => s.isPlaying);
  const sceneElapsedMs = useSeriesStore((s) => s.sceneElapsedMs);
  const isMuted = useSeriesStore((s) => s.isMuted);
  const showSubtitles = useSeriesStore((s) => s.showSubtitles);
  const musicEnabled = useSeriesStore((s) => s.musicEnabled);
  const sfxEnabled = useSeriesStore((s) => s.sfxEnabled);

  const togglePlayPause = useSeriesStore((s) => s.togglePlayPause);
  const setSceneElapsedMs = useSeriesStore((s) => s.setSceneElapsedMs);
  const nextScene = useSeriesStore((s) => s.nextScene);
  const prevScene = useSeriesStore((s) => s.prevScene);
  const goToScene = useSeriesStore((s) => s.goToScene);
  const nextEpisode = useSeriesStore((s) => s.nextEpisode);
  const prevEpisode = useSeriesStore((s) => s.prevEpisode);
  const skipIntro = useSeriesStore((s) => s.skipIntro);
  const exitPlayer = useSeriesStore((s) => s.exitPlayer);
  const toggleMute = useSeriesStore((s) => s.toggleMute);
  const toggleSubtitles = useSeriesStore((s) => s.toggleSubtitles);
  const toggleMusic = useSeriesStore((s) => s.toggleMusic);
  const toggleSfx = useSeriesStore((s) => s.toggleSfx);
  const setShowEpisodeSelector = useSeriesStore(
    (s) => s.setShowEpisodeSelector
  );
  const setViewMode = useSeriesStore((s) => s.setViewMode);

  const { unlockAudio, setSceneAudio, playSfx } = useAudioEngine();

  const episode = EPISODES_DATA[currentEpisodeId];
  const currentScene = episode.scenes[currentSceneIndex] ?? episode.scenes[0];
  const epIndex = EPISODES_ORDER.indexOf(currentEpisodeId);
  const hasPrevEpisode = epIndex > 0;
  const hasNextEpisode = epIndex < EPISODES_ORDER.length - 1;

  // Toggle browser fullscreen
  const toggleFullscreen = useCallback(() => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      playerRootRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useKeyboardShortcuts(toggleFullscreen);

  // Sync scene audio mood & ambient
  useEffect(() => {
    setSceneAudio(
      currentScene.id,
      currentScene.musicCue ?? "ambient-intro",
      currentScene.ambientCue ?? "none"
    );
  }, [currentScene.id, currentScene.musicCue, currentScene.ambientCue, setSceneAudio]);

  // Playback ticker
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      const state = useSeriesStore.getState();
      const ep = EPISODES_DATA[state.currentEpisodeId];
      const sc = ep.scenes[state.currentSceneIndex];
      if (!sc) return;

      const nextElapsed = state.sceneElapsedMs + 100;
      if (nextElapsed >= sc.durationMs) {
        state.nextScene();
      } else {
        state.setSceneElapsedMs(nextElapsed);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Auto-hide HUD while playing
  const wakeHud = useCallback(() => {
    setHudVisible(true);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    if (isPlaying) {
      hideTimerRef.current = setTimeout(() => {
        setHudVisible(false);
      }, 3600);
    }
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      setHudVisible(false);
    }, 3600);
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [isPlaying, currentScene.id]);

  // Calculate episode-wide timeline offsets for accurate scrubbing
  const timelineMeta = useMemo(() => {
    let total = 0;
    const offsets: { start: number; end: number; duration: number }[] = [];
    for (const s of episode.scenes) {
      offsets.push({ start: total, end: total + s.durationMs, duration: s.durationMs });
      total += s.durationMs;
    }
    const currentOffset =
      (offsets[currentSceneIndex]?.start ?? 0) + sceneElapsedMs;
    const ratio = total > 0 ? Math.min(1, currentOffset / total) : 0;
    return { total, offsets, currentOffset, ratio };
  }, [episode.scenes, currentSceneIndex, sceneElapsedMs]);

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const targetMs = pct * timelineMeta.total;

    for (let i = 0; i < timelineMeta.offsets.length; i++) {
      const seg = timelineMeta.offsets[i];
      if (targetMs <= seg.end || i === timelineMeta.offsets.length - 1) {
        goToScene(i);
        setSceneElapsedMs(Math.max(0, targetMs - seg.start));
        playSfx("click");
        break;
      }
    }
  };

  const formatMs = (ms: number) => {
    const totalSec = Math.floor(ms / 1000);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div
      ref={playerRootRef}
      onMouseMove={wakeHud}
      onTouchStart={wakeHud}
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#080808] text-white select-none"
    >
      {/* ACTIVE SCENE STAGE */}
      <div className="absolute inset-0">
        <SceneRenderer
          episodeId={currentEpisodeId}
          scene={currentScene}
          sceneIndex={currentSceneIndex}
          isPlaying={isPlaying}
        />
      </div>

      {/* TOP PLAYER BAR */}
      <div
        className={`relative z-30 flex items-center justify-between bg-gradient-to-b from-black/90 via-black/55 to-transparent px-4 py-4 transition-opacity duration-300 sm:px-8 ${
          hudVisible || !isPlaying
            ? "opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={() => exitPlayer("home")}
            className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3.5 py-2 text-xs font-semibold tracking-wider text-white transition hover:border-white/40 hover:bg-white/15"
            aria-label="Return to Home"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">HOME</span>
          </button>

          <div>
            <p className="font-mono text-[10px] tracking-[0.24em] text-[#E50914]">
              {episode.numberLabel} • SCENE {currentSceneIndex + 1}/
              {episode.scenes.length}
            </p>
            <h2 className="font-display text-lg tracking-wider text-white sm:text-2xl">
              {episode.title}{" "}
              <span className="font-sans text-xs font-normal text-[#A0A0A0]">
                — {currentScene.title}
              </span>
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {currentSceneIndex === 0 && episode.scenes.length > 1 && (
            <button
              onClick={() => {
                skipIntro();
                playSfx("whoosh");
              }}
              className="rounded border border-white/30 bg-black/70 px-3.5 py-1.5 text-xs font-bold tracking-widest text-white transition hover:bg-white hover:text-black"
            >
              SKIP INTRO →
            </button>
          )}

          <button
            onClick={() => setShowEpisodeSelector(true)}
            className="flex items-center gap-1.5 rounded border border-white/15 bg-black/60 px-3 py-2 text-xs font-semibold tracking-wider text-white transition hover:border-white/40"
          >
            <Layers className="h-4 w-4 text-[#E50914]" />
            <span className="hidden sm:inline">EPISODES</span>
          </button>

          <button
            onClick={() => setViewMode("archive")}
            className="flex items-center gap-1.5 rounded border border-white/15 bg-black/60 px-3 py-2 text-xs font-semibold tracking-wider text-white transition hover:border-[#E50914]"
          >
            <FolderGit2 className="h-4 w-4" />
            <span className="hidden sm:inline">ARCHIVE</span>
          </button>
        </div>
      </div>

      {/* BOTTOM SUBTITLES + PLAYBACK CONTROLS */}
      <div className="relative z-30 flex flex-col justify-end">
        {/* Subtitles / Voiceover Captions */}
        {showSubtitles && currentScene.subtitle && (
          <div className="pointer-events-none mx-auto mb-3 max-w-3xl px-4 text-center">
            <div className="inline-block rounded bg-black/75 px-4 py-2 text-xs font-medium leading-relaxed tracking-wide text-white shadow-lg backdrop-blur-sm sm:text-sm md:text-base">
              {currentScene.subtitle}
            </div>
          </div>
        )}

        {/* Interactive Hint Pill */}
        {currentScene.interactiveHint && (
          <div className="pointer-events-none mx-auto mb-2 flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-black/70 px-3 py-1 font-mono text-[10px] tracking-wider text-amber-200">
            <Sparkles className="h-3 w-3" />
            <span>{currentScene.interactiveHint}</span>
          </div>
        )}

        {/* Control Dock */}
        <div
          className={`bg-gradient-to-t from-black/95 via-black/80 to-transparent px-4 pt-6 pb-5 transition-opacity duration-300 sm:px-8 ${
            hudVisible || !isPlaying
              ? "opacity-100"
              : "pointer-events-none opacity-0"
          }`}
        >
          {/* Interactive Timeline Scrub Bar with Scene Markers */}
          <div className="mb-3">
            <div
              onClick={handleScrub}
              role="slider"
              aria-label="Episode playback timeline"
              aria-valuemin={0}
              aria-valuemax={timelineMeta.total}
              aria-valuenow={timelineMeta.currentOffset}
              tabIndex={0}
              className="group relative flex h-3 cursor-pointer items-center"
            >
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20 transition-all group-hover:h-2">
                <div
                  className="h-full bg-[#E50914] transition-all duration-100"
                  style={{ width: `${timelineMeta.ratio * 100}%` }}
                />
              </div>

              {/* Scene Tick Dividers */}
              {timelineMeta.offsets.slice(1).map((seg, idx) => (
                <div
                  key={idx}
                  className="pointer-events-none absolute top-1/2 h-2.5 w-[2px] -translate-y-1/2 bg-black/70"
                  style={{
                    left: `${(seg.start / timelineMeta.total) * 100}%`,
                  }}
                />
              ))}
            </div>

            <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-[#A0A0A0]">
              <span>
                {formatMs(timelineMeta.currentOffset)} /{" "}
                {formatMs(timelineMeta.total)}
              </span>
              <span className="hidden sm:inline">
                SPACE: PLAY/PAUSE • ←/→: SCENES • M: MUTE • F: FULLSCREEN • ESC: EXIT
              </span>
            </div>
          </div>

          {/* Buttons Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => {
                  unlockAudio();
                  togglePlayPause();
                  playSfx("click");
                }}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition hover:scale-105"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5 fill-black" />
                ) : (
                  <Play className="h-5 w-5 fill-black" />
                )}
              </button>

              <button
                onClick={() => {
                  prevScene();
                  playSfx("click");
                }}
                aria-label="Previous Scene"
                title="Previous Scene (Arrow Left)"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                onClick={() => {
                  nextScene();
                  playSfx("click");
                }}
                aria-label="Next Scene"
                title="Next Scene (Arrow Right)"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <div className="mx-1 hidden h-5 w-[1px] bg-white/15 sm:block" />

              <button
                onClick={() => {
                  prevEpisode();
                  playSfx("whoosh");
                }}
                disabled={!hasPrevEpisode}
                title="Previous Episode"
                className="flex items-center gap-1 rounded border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold tracking-wider text-white transition hover:bg-white/15 disabled:opacity-30"
              >
                <SkipBack className="h-3.5 w-3.5" />
                <span className="hidden md:inline">PREV EP</span>
              </button>

              <button
                onClick={() => {
                  nextEpisode();
                  playSfx("whoosh");
                }}
                disabled={!hasNextEpisode}
                title="Next Episode"
                className="flex items-center gap-1 rounded border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold tracking-wider text-white transition hover:border-[#E50914] hover:bg-[#E50914] disabled:opacity-30"
              >
                <span className="hidden md:inline">NEXT EP</span>
                <SkipForward className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Audio, Subtitles & Fullscreen Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  unlockAudio();
                  toggleMute();
                }}
                title="Mute / Unmute (M)"
                aria-label={isMuted ? "Unmute" : "Mute"}
                className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                  isMuted
                    ? "border-[#E50914]/60 bg-[#E50914]/20 text-[#E50914]"
                    : "border-white/15 bg-white/5 text-white hover:bg-white/15"
                }`}
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>

              <button
                onClick={() => {
                  unlockAudio();
                  toggleMusic();
                }}
                title="Toggle Background Music"
                className={`flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-[11px] font-mono transition ${
                  musicEnabled
                    ? "border-white/25 bg-white/10 text-white"
                    : "border-white/10 bg-black/40 text-[#A0A0A0]"
                }`}
              >
                <Music className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">BGM</span>
              </button>

              <button
                onClick={() => {
                  unlockAudio();
                  toggleSfx();
                }}
                title="Toggle Sound Effects"
                className={`flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-[11px] font-mono transition ${
                  sfxEnabled
                    ? "border-white/25 bg-white/10 text-white"
                    : "border-white/10 bg-black/40 text-[#A0A0A0]"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">SFX</span>
              </button>

              <button
                onClick={toggleSubtitles}
                title="Toggle Subtitles"
                className={`flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-[11px] font-mono transition ${
                  showSubtitles
                    ? "border-[#E50914]/60 bg-[#E50914]/20 text-white"
                    : "border-white/10 bg-black/40 text-[#A0A0A0]"
                }`}
              >
                <Captions className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">CC</span>
              </button>

              <button
                onClick={toggleFullscreen}
                title="Fullscreen (F)"
                aria-label="Toggle Fullscreen"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <EpisodeSelectorOverlay />
    </div>
  );
}
