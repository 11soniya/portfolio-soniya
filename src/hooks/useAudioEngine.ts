"use client";

import { useCallback, useEffect, useRef } from "react";
import { AmbientTrackId, MusicMood, SfxType } from "@/data/types";
import { useSeriesStore } from "@/store/useSeriesStore";

/**
 * Optional local voiceover audio files.
 * Drop `.mp3` / `.wav` recordings into `public/audio/voiceover/` and map scene IDs here.
 * When null/missing, the engine safely falls back to visual subtitles + optional silence.
 */
export const VOICEOVER_FILES: Record<string, string | null> = {
  "prequel-dreams-doodles": null,
  "prequel-railway-station": null,
  "sem1-nervous": null,
  "sem2-comp-nit": null,
  "sem2-cgpa-flashback": null,
  "finale-montage": null,
};

interface MoodChord {
  notes: number[];
  waveform: OscillatorType;
  filterHz: number;
  gain: number;
}

const MUSIC_CHORDS: Record<MusicMood, MoodChord> = {
  none: { notes: [], waveform: "sine", filterHz: 400, gain: 0 },
  "ambient-intro": {
    notes: [110, 164.81, 220, 261.63],
    waveform: "sine",
    filterHz: 520,
    gain: 0.045,
  },
  "dreamy-piano": {
    notes: [130.81, 196, 246.94, 329.63],
    waveform: "triangle",
    filterHz: 780,
    gain: 0.04,
  },
  "tense-tick": {
    notes: [98, 146.83, 207.65],
    waveform: "triangle",
    filterHz: 450,
    gain: 0.045,
  },
  "robotics-drive": {
    notes: [110, 164.81, 220, 293.66],
    waveform: "sawtooth",
    filterHz: 620,
    gain: 0.032,
  },
  "triumph-swell": {
    notes: [146.83, 220, 293.66, 369.99],
    waveform: "triangle",
    filterHz: 950,
    gain: 0.05,
  },
  "comedic-rewind": {
    notes: [196, 246.94, 293.66],
    waveform: "triangle",
    filterHz: 1100,
    gain: 0.035,
  },
  "glitch-bass": {
    notes: [73.42, 110, 155.56],
    waveform: "sawtooth",
    filterHz: 390,
    gain: 0.045,
  },
  "idea-spark": {
    notes: [174.61, 220, 261.63, 349.23],
    waveform: "sine",
    filterHz: 1050,
    gain: 0.045,
  },
  "ongoing-pulse": {
    notes: [123.47, 185, 246.94, 311.13],
    waveform: "triangle",
    filterHz: 720,
    gain: 0.04,
  },
  "finale-anthem": {
    notes: [130.81, 196, 261.63, 329.63, 392],
    waveform: "triangle",
    filterHz: 1200,
    gain: 0.055,
  },
};

class CinematicAudioController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private ambientBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private activeMusicNodes: AudioNode[] = [];
  private activeAmbientNodes: AudioNode[] = [];
  private activeVoiceAudio: HTMLAudioElement | null = null;
  private currentMusicMood: MusicMood = "none";
  private currentAmbient: AmbientTrackId = "none";

  public ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.85;
      this.masterGain.connect(this.ctx.destination);

      this.musicBus = this.ctx.createGain();
      this.musicBus.gain.value = 1;
      this.musicBus.connect(this.masterGain);

      this.ambientBus = this.ctx.createGain();
      this.ambientBus.gain.value = 0.7;
      this.ambientBus.connect(this.masterGain);

      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = 1;
      this.sfxBus.connect(this.masterGain);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public syncChannels({
    unlocked,
    muted,
    musicEnabled,
    sfxEnabled,
    voiceoverEnabled,
    isPlaying,
  }: {
    unlocked: boolean;
    muted: boolean;
    musicEnabled: boolean;
    sfxEnabled: boolean;
    voiceoverEnabled: boolean;
    isPlaying: boolean;
  }) {
    if (!unlocked || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const masterTarget = muted ? 0 : 0.85;
    this.masterGain.gain.setTargetAtTime(masterTarget, now, 0.08);
    if (this.musicBus) {
      this.musicBus.gain.setTargetAtTime(
        musicEnabled && isPlaying ? 1 : 0,
        now,
        0.15
      );
    }
    if (this.ambientBus) {
      this.ambientBus.gain.setTargetAtTime(isPlaying ? 0.75 : 0, now, 0.15);
    }
    if (this.sfxBus) {
      this.sfxBus.gain.setTargetAtTime(sfxEnabled ? 1 : 0, now, 0.05);
    }
    if (this.activeVoiceAudio) {
      this.activeVoiceAudio.muted = muted || !voiceoverEnabled;
      if (!isPlaying) this.activeVoiceAudio.pause();
    }
  }

  public setMusicMood(mood: MusicMood, unlocked: boolean) {
    if (!unlocked || mood === this.currentMusicMood) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.musicBus) return;

    this.stopMusicNodes();
    this.currentMusicMood = mood;

    const spec = MUSIC_CHORDS[mood];
    if (!spec || spec.notes.length === 0) return;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = spec.filterHz;

    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    chordGain.gain.exponentialRampToValueAtTime(
      spec.gain,
      ctx.currentTime + 1.1
    );

    filter.connect(chordGain);
    chordGain.connect(this.musicBus);
    this.activeMusicNodes.push(filter, chordGain);

    spec.notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = spec.waveform;
      osc.frequency.value = freq;
      osc.detune.value = (idx - 1.5) * 4;
      osc.connect(filter);
      osc.start();
      this.activeMusicNodes.push(osc);
    });
  }

  public setAmbient(track: AmbientTrackId, unlocked: boolean) {
    if (!unlocked || track === this.currentAmbient) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.ambientBus) return;

    this.stopAmbientNodes();
    this.currentAmbient = track;
    if (track === "none") return;

    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = track === "rain-station" ? "bandpass" : "lowpass";
    filter.frequency.value =
      track === "rain-station"
        ? 950
        : track === "robotics-lab"
          ? 420
          : track === "cafe-lofi"
            ? 560
            : 280;

    const gain = ctx.createGain();
    gain.gain.value = track === "rain-station" ? 0.032 : 0.016;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ambientBus);
    noise.start();
    this.activeAmbientNodes.push(noise, filter, gain);
  }

  public playVoiceover(sceneId: string, unlocked: boolean, enabled: boolean) {
    if (this.activeVoiceAudio) {
      this.activeVoiceAudio.pause();
      this.activeVoiceAudio = null;
    }
    if (!unlocked || !enabled) return;
    const filePath = VOICEOVER_FILES[sceneId];
    if (!filePath) return;
    try {
      const audio = new Audio(filePath);
      audio.volume = 0.9;
      audio.play().catch(() => {});
      this.activeVoiceAudio = audio;
    } catch {
      // Silent fallback when audio file is absent
    }
  }

  public playSfx(type: SfxType, unlocked: boolean, enabled: boolean, muted: boolean) {
    if (!unlocked || !enabled || muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxBus) return;

    const now = ctx.currentTime;

    if (type === "netflix-tudum") {
      // Original deep cinematic double-impact chord (non-copyrighted synthesis)
      [55, 82.41, 110, 164.81].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = i < 2 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(0.16 / (i + 1), now + 0.06);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
        osc.connect(g);
        g.connect(this.sfxBus!);
        osc.start(now);
        osc.stop(now + 1.65);
      });
      return;
    }

    if (type === "train-horn") {
      [277.18, 349.23, 415.3].forEach((freq) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.93, now + 1.4);
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 900;
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(0.045, now + 0.15);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
        osc.connect(filter);
        filter.connect(g);
        g.connect(this.sfxBus!);
        osc.start(now);
        osc.stop(now + 1.5);
      });
      return;
    }

    if (type === "impact-thud") {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.35);
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.connect(g);
      g.connect(this.sfxBus);
      osc.start(now);
      osc.stop(now + 0.42);
      return;
    }

    if (type === "comedic-boing") {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.16);
      osc.frequency.exponentialRampToValueAtTime(330, now + 0.34);
      g.gain.setValueAtTime(0.1, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.connect(g);
      g.connect(this.sfxBus);
      osc.start(now);
      osc.stop(now + 0.4);
      return;
    }

    if (type === "rewind-zip") {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.42);
      g.gain.setValueAtTime(0.06, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.connect(g);
      g.connect(this.sfxBus);
      osc.start(now);
      osc.stop(now + 0.46);
      return;
    }

    if (type === "glitch-zap") {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.setValueAtTime(95, now + 0.06);
      osc.frequency.setValueAtTime(310, now + 0.12);
      g.gain.setValueAtTime(0.06, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(g);
      g.connect(this.sfxBus);
      osc.start(now);
      osc.stop(now + 0.25);
      return;
    }

    if (type === "success-chime") {
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);
        g.gain.setValueAtTime(0.001, now + idx * 0.07);
        g.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.07 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.45);
        osc.connect(g);
        g.connect(this.sfxBus!);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.48);
      });
      return;
    }

    // Default crisp UI / doodle / typewriter / whoosh
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type === "whoosh" ? "triangle" : "sine";
    const startFreq =
      type === "doodle-pop"
        ? 580
        : type === "typewriter-tick"
          ? 920
          : type === "whoosh"
            ? 240
            : 440;
    const endFreq =
      type === "whoosh" ? 90 : type === "doodle-pop" ? 820 : startFreq * 0.7;
    const dur = type === "whoosh" ? 0.22 : 0.08;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
    g.gain.setValueAtTime(type === "typewriter-tick" ? 0.025 : 0.055, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(this.sfxBus);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  private stopMusicNodes() {
    this.activeMusicNodes.forEach((n) => {
      try {
        if ("stop" in n && typeof (n as OscillatorNode).stop === "function") {
          (n as OscillatorNode).stop();
        }
        n.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    });
    this.activeMusicNodes = [];
  }

  private stopAmbientNodes() {
    this.activeAmbientNodes.forEach((n) => {
      try {
        if (
          "stop" in n &&
          typeof (n as AudioBufferSourceNode).stop === "function"
        ) {
          (n as AudioBufferSourceNode).stop();
        }
        n.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    });
    this.activeAmbientNodes = [];
  }
}

const singletonController = new CinematicAudioController();

export function useAudioEngine() {
  const audioUnlocked = useSeriesStore((s) => s.audioUnlocked);
  const isMuted = useSeriesStore((s) => s.isMuted);
  const musicEnabled = useSeriesStore((s) => s.musicEnabled);
  const sfxEnabled = useSeriesStore((s) => s.sfxEnabled);
  const voiceoverEnabled = useSeriesStore((s) => s.voiceoverEnabled);
  const isPlaying = useSeriesStore((s) => s.isPlaying);

  const stateRef = useRef({
    audioUnlocked,
    isMuted,
    musicEnabled,
    sfxEnabled,
    voiceoverEnabled,
    isPlaying,
  });

  useEffect(() => {
    stateRef.current = {
      audioUnlocked,
      isMuted,
      musicEnabled,
      sfxEnabled,
      voiceoverEnabled,
      isPlaying,
    };
    singletonController.syncChannels({
      unlocked: audioUnlocked,
      muted: isMuted,
      musicEnabled,
      sfxEnabled,
      voiceoverEnabled,
      isPlaying,
    });
  }, [
    audioUnlocked,
    isMuted,
    musicEnabled,
    sfxEnabled,
    voiceoverEnabled,
    isPlaying,
  ]);

  const unlockAudio = useCallback(() => {
    singletonController.ensureContext();
  }, []);

  const setSceneAudio = useCallback(
    (sceneId: string, music: MusicMood = "none", ambient: AmbientTrackId = "none") => {
      const { audioUnlocked: unlocked, voiceoverEnabled: vo } = stateRef.current;
      singletonController.setMusicMood(music, unlocked);
      singletonController.setAmbient(ambient, unlocked);
      singletonController.playVoiceover(sceneId, unlocked, vo);
    },
    []
  );

  const playSfx = useCallback((type: SfxType) => {
    const { audioUnlocked: unlocked, sfxEnabled: sfx, isMuted: muted } =
      stateRef.current;
    singletonController.playSfx(type, unlocked, sfx, muted);
  }, []);

  return {
    unlockAudio,
    setSceneAudio,
    playSfx,
  };
}
