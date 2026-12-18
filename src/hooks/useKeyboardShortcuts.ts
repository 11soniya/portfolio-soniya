"use client";

import { useEffect } from "react";
import { useSeriesStore } from "@/store/useSeriesStore";

export function useKeyboardShortcuts(onToggleFullscreen?: () => void) {
  const viewMode = useSeriesStore((s) => s.viewMode);
  const showMoreInfo = useSeriesStore((s) => s.showMoreInfo);
  const showEpisodeSelector = useSeriesStore((s) => s.showEpisodeSelector);
  const showResumeModal = useSeriesStore((s) => s.showResumeModal);
  const showContactModal = useSeriesStore((s) => s.showContactModal);
  const selectedProjectId = useSeriesStore((s) => s.selectedProjectId);

  const togglePlayPause = useSeriesStore((s) => s.togglePlayPause);
  const toggleMute = useSeriesStore((s) => s.toggleMute);
  const nextScene = useSeriesStore((s) => s.nextScene);
  const prevScene = useSeriesStore((s) => s.prevScene);
  const exitPlayer = useSeriesStore((s) => s.exitPlayer);
  const setShowMoreInfo = useSeriesStore((s) => s.setShowMoreInfo);
  const setShowEpisodeSelector = useSeriesStore((s) => s.setShowEpisodeSelector);
  const setShowResumeModal = useSeriesStore((s) => s.setShowResumeModal);
  const setShowContactModal = useSeriesStore((s) => s.setShowContactModal);
  const setSelectedProjectId = useSeriesStore((s) => s.setSelectedProjectId);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "Escape") {
        if (selectedProjectId) {
          setSelectedProjectId(null);
          return;
        }
        if (showContactModal) {
          setShowContactModal(false);
          return;
        }
        if (showResumeModal) {
          setShowResumeModal(false);
          return;
        }
        if (showEpisodeSelector) {
          setShowEpisodeSelector(false);
          return;
        }
        if (showMoreInfo) {
          setShowMoreInfo(false);
          return;
        }
        if (viewMode === "watch") {
          exitPlayer("home");
          return;
        }
      }

      if (viewMode !== "watch") return;

      if (e.code === "Space") {
        e.preventDefault();
        togglePlayPause();
      } else if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        toggleMute();
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        onToggleFullscreen?.();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        nextScene();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevScene();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    viewMode,
    showMoreInfo,
    showEpisodeSelector,
    showResumeModal,
    showContactModal,
    selectedProjectId,
    togglePlayPause,
    toggleMute,
    nextScene,
    prevScene,
    exitPlayer,
    setShowMoreInfo,
    setShowEpisodeSelector,
    setShowResumeModal,
    setShowContactModal,
    setSelectedProjectId,
    onToggleFullscreen,
  ]);
}
