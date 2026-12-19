"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { EPISODES_DATA, EPISODES_ORDER } from "@/data/episodesData";
import { EpisodeId, ViewMode } from "@/data/types";

interface SeriesState {
  // Persisted preferences & continue-watching state
  currentEpisodeId: EpisodeId;
  currentSceneIndex: number;
  watchedEpisodes: EpisodeId[];
  isMuted: boolean;
  showSubtitles: boolean;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  voiceoverEnabled: boolean;
  hasStartedOnce: boolean;
  inMyList: boolean;

  // Ephemeral UI & playback state
  viewMode: ViewMode;
  isPlaying: boolean;
  sceneElapsedMs: number;
  audioUnlocked: boolean;
  showMoreInfo: boolean;
  showEpisodeSelector: boolean;
  showComingSoonModal: boolean;
  showResumeModal: boolean;
  showContactModal: boolean;
  selectedProjectId: string | null;

  // Actions
  setViewMode: (mode: ViewMode) => void;
  unlockAudioAndStart: (episodeId?: EpisodeId, sceneIndex?: number) => void;
  playEpisode: (episodeId: EpisodeId, sceneIndex?: number) => void;
  resumeWatching: () => void;
  togglePlayPause: () => void;
  setIsPlaying: (playing: boolean) => void;
  setSceneElapsedMs: (ms: number) => void;
  nextScene: () => void;
  prevScene: () => void;
  goToScene: (index: number) => void;
  nextEpisode: () => void;
  prevEpisode: () => void;
  skipIntro: () => void;
  exitPlayer: (targetMode?: ViewMode) => void;
  toggleMute: () => void;
  toggleSubtitles: () => void;
  toggleMusic: () => void;
  toggleSfx: () => void;
  toggleVoiceover: () => void;
  toggleMyList: () => void;
  setShowMoreInfo: (open: boolean) => void;
  setShowEpisodeSelector: (open: boolean) => void;
  setShowComingSoonModal: (open: boolean) => void;
  setShowResumeModal: (open: boolean) => void;
  setShowContactModal: (open: boolean) => void;
  setSelectedProjectId: (id: string | null) => void;
  markEpisodeVisited: (episodeId: EpisodeId) => void;
}

export const useSeriesStore = create<SeriesState>()(
  persist(
    (set, get) => ({
      currentEpisodeId: "prequel",
      currentSceneIndex: 0,
      watchedEpisodes: [],
      isMuted: false,
      showSubtitles: true,
      musicEnabled: true,
      sfxEnabled: true,
      voiceoverEnabled: true,
      hasStartedOnce: false,
      inMyList: false,

      viewMode: "home",
      isPlaying: false,
      sceneElapsedMs: 0,
      audioUnlocked: false,
      showMoreInfo: false,
      showEpisodeSelector: false,
      showComingSoonModal: false,
      showResumeModal: false,
      showContactModal: false,
      selectedProjectId: null,

      setViewMode: (mode) =>
        set({
          viewMode: mode,
          isPlaying: mode === "watch",
          showMoreInfo: false,
          showEpisodeSelector: false,
          showComingSoonModal: false,
        }),

      unlockAudioAndStart: (episodeId = "prequel", sceneIndex = 0) =>
        set((state) => ({
          audioUnlocked: true,
          hasStartedOnce: true,
          viewMode: "watch",
          currentEpisodeId: episodeId,
          currentSceneIndex: sceneIndex,
          sceneElapsedMs: 0,
          isPlaying: true,
          showMoreInfo: false,
          showEpisodeSelector: false,
          watchedEpisodes: state.watchedEpisodes.includes(episodeId)
            ? state.watchedEpisodes
            : [...state.watchedEpisodes, episodeId],
        })),

      playEpisode: (episodeId, sceneIndex = 0) =>
        set((state) => ({
          audioUnlocked: true,
          hasStartedOnce: true,
          viewMode: "watch",
          currentEpisodeId: episodeId,
          currentSceneIndex: sceneIndex,
          sceneElapsedMs: 0,
          isPlaying: true,
          showMoreInfo: false,
          showEpisodeSelector: false,
          watchedEpisodes: state.watchedEpisodes.includes(episodeId)
            ? state.watchedEpisodes
            : [...state.watchedEpisodes, episodeId],
        })),

      resumeWatching: () => {
        const { currentEpisodeId, currentSceneIndex } = get();
        get().playEpisode(currentEpisodeId, currentSceneIndex);
      },

      togglePlayPause: () => set((state) => ({ isPlaying: !state.isPlaying })),
      setIsPlaying: (playing) => set({ isPlaying: playing }),
      setSceneElapsedMs: (ms) => set({ sceneElapsedMs: ms }),

      nextScene: () => {
        const { currentEpisodeId, currentSceneIndex } = get();
        const episode = EPISODES_DATA[currentEpisodeId];
        if (!episode) return;
        if (currentSceneIndex + 1 < episode.scenes.length) {
          set({ currentSceneIndex: currentSceneIndex + 1, sceneElapsedMs: 0 });
        } else {
          get().nextEpisode();
        }
      },

      prevScene: () => {
        const { currentEpisodeId, currentSceneIndex } = get();
        if (currentSceneIndex > 0) {
          set({ currentSceneIndex: currentSceneIndex - 1, sceneElapsedMs: 0 });
        } else {
          const epIdx = EPISODES_ORDER.indexOf(currentEpisodeId);
          if (epIdx > 0) {
            const prevEpId = EPISODES_ORDER[epIdx - 1];
            const prevEp = EPISODES_DATA[prevEpId];
            set({
              currentEpisodeId: prevEpId,
              currentSceneIndex: Math.max(0, prevEp.scenes.length - 1),
              sceneElapsedMs: 0,
            });
          }
        }
      },

      goToScene: (index) => {
        const { currentEpisodeId } = get();
        const ep = EPISODES_DATA[currentEpisodeId];
        if (!ep) return;
        const clamped = Math.max(0, Math.min(index, ep.scenes.length - 1));
        set({ currentSceneIndex: clamped, sceneElapsedMs: 0 });
      },

      nextEpisode: () => {
        const { currentEpisodeId, watchedEpisodes } = get();
        const idx = EPISODES_ORDER.indexOf(currentEpisodeId);
        if (idx + 1 < EPISODES_ORDER.length) {
          const nextId = EPISODES_ORDER[idx + 1];
          set({
            currentEpisodeId: nextId,
            currentSceneIndex: 0,
            sceneElapsedMs: 0,
            isPlaying: true,
            watchedEpisodes: watchedEpisodes.includes(nextId)
              ? watchedEpisodes
              : [...watchedEpisodes, nextId],
          });
        } else {
          // Completed Finale -> Pause cleanly on final frame
          set({ isPlaying: false });
        }
      },

      prevEpisode: () => {
        const { currentEpisodeId } = get();
        const idx = EPISODES_ORDER.indexOf(currentEpisodeId);
        if (idx > 0) {
          const prevId = EPISODES_ORDER[idx - 1];
          set({
            currentEpisodeId: prevId,
            currentSceneIndex: 0,
            sceneElapsedMs: 0,
            isPlaying: true,
          });
        }
      },

      skipIntro: () => {
        const { currentEpisodeId, currentSceneIndex } = get();
        const ep = EPISODES_DATA[currentEpisodeId];
        if (!ep) return;
        if (currentSceneIndex === 0 && ep.scenes.length > 1) {
          set({ currentSceneIndex: 1, sceneElapsedMs: 0 });
        }
      },

      exitPlayer: (targetMode = "home") =>
        set({
          viewMode: targetMode,
          isPlaying: false,
          showEpisodeSelector: false,
        }),

      toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
      toggleSubtitles: () =>
        set((state) => ({ showSubtitles: !state.showSubtitles })),
      toggleMusic: () => set((state) => ({ musicEnabled: !state.musicEnabled })),
      toggleSfx: () => set((state) => ({ sfxEnabled: !state.sfxEnabled })),
      toggleVoiceover: () =>
        set((state) => ({ voiceoverEnabled: !state.voiceoverEnabled })),
      toggleMyList: () => set((state) => ({ inMyList: !state.inMyList })),

      setShowMoreInfo: (open) => set({ showMoreInfo: open }),
      setShowEpisodeSelector: (open) => set({ showEpisodeSelector: open }),
      setShowComingSoonModal: (open) => set({ showComingSoonModal: open }),
      setShowResumeModal: (open) => set({ showResumeModal: open }),
      setShowContactModal: (open) => set({ showContactModal: open }),
      setSelectedProjectId: (id) => set({ selectedProjectId: id }),

      markEpisodeVisited: (episodeId) =>
        set((state) => ({
          watchedEpisodes: state.watchedEpisodes.includes(episodeId)
            ? state.watchedEpisodes
            : [...state.watchedEpisodes, episodeId],
        })),
    }),
    {
      name: "the-developer-soniya-series-v1",
      partialize: (state) => ({
        currentEpisodeId: state.currentEpisodeId,
        currentSceneIndex: state.currentSceneIndex,
        watchedEpisodes: state.watchedEpisodes,
        isMuted: state.isMuted,
        showSubtitles: state.showSubtitles,
        musicEnabled: state.musicEnabled,
        sfxEnabled: state.sfxEnabled,
        voiceoverEnabled: state.voiceoverEnabled,
        hasStartedOnce: state.hasStartedOnce,
        inMyList: state.inMyList,
      }),
    }
  )
);
