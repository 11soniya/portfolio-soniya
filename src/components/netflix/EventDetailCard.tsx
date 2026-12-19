"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { JourneyEventItem } from "@/data/journeyRollData";
import { AnimeEventEyes, AnimeGazeState } from "./AnimeEventEyes";

interface EventDetailCardProps {
  event: JourneyEventItem | null;
  reducedMotion: boolean;
  onClose: () => void;
}

interface EventCardPalette {
  solidBg: string;
  accentColor: string;
}

const EVENT_CARD_PALETTES: Record<string, EventCardPalette> = {
  "exp-iit-ropar": {
    solidBg: "#7A1E2B",
    accentColor: "#F87171",
  },
  "exp-cognitia": {
    solidBg: "#173C8C",
    accentColor: "#60A5FA",
  },
  "exp-nit-kurukshetra": {
    solidBg: "#0E4A3C",
    accentColor: "#34D399",
  },
  "exp-paranox-rishihood": {
    solidBg: "#5A1828",
    accentColor: "#FB7185",
  },
  "exp-rexia-starhacks": {
    solidBg: "#431E59",
    accentColor: "#E879F9",
  },
  "exp-techspan-prompt": {
    solidBg: "#162447",
    accentColor: "#FBBF24",
  },
  "exp-neo-colab": {
    solidBg: "#13293D",
    accentColor: "#38BDF8",
  },
};

const DEFAULT_PALETTE: EventCardPalette = {
  solidBg: "#18181b",
  accentColor: "#E50914",
};

function isCertificateAvailable(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  return (
    trimmed.length > 0 &&
    (/^https?:\/\//i.test(trimmed) || trimmed.startsWith("/")) &&
    !trimmed.includes("placeholder")
  );
}

export function EventDetailCard({
  event,
  reducedMotion,
  onClose,
}: EventDetailCardProps) {
  const gazeRef = useRef<AnimeGazeState>({ x: 0, y: 0, hovering: false });
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showEventImage =
    Boolean(event?.photoUrl) && failedSrc !== event?.photoUrl;

  useEffect(() => {
    if (!event) {
      gazeRef.current = { x: 0, y: 0, hovering: false };
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [event, onClose]);

  const handleArtworkPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    gazeRef.current = {
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
      hovering: true,
    };
  };

  const handleArtworkPointerLeave = () => {
    gazeRef.current.hovering = false;
  };

  const palette = event
    ? (EVENT_CARD_PALETTES[event.id] ?? DEFAULT_PALETTE)
    : DEFAULT_PALETTE;
  const hasCertificate = isCertificateAvailable(event?.certificateUrl);

  const modalContent = (
    <AnimatePresence>
      {event && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/72 p-4 backdrop-blur-[2px] sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-detail-card-title"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 6 }
            }
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[440px] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#121214] shadow-[0_32px_80px_rgba(0,0,0,0.88)]"
          >
            {/* Discreet Top-Right Close Control */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close event card"
              className="absolute top-3.5 right-3.5 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white/80 transition hover:bg-black/75 hover:text-white focus:outline-none"
            >
              <X className="h-4 w-4" />
            </button>

            {/* UPPER ANIME ARTWORK FRAME (Solid Colour Ground + 10-Layer Animated Anime Girl, or Photo) */}
            <div
              onPointerMove={handleArtworkPointerMove}
              onPointerLeave={handleArtworkPointerLeave}
              className="relative h-[222px] w-full overflow-hidden sm:h-[238px]"
              style={{ backgroundColor: palette.solidBg }}
            >
              {showEventImage && event.photoUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={event.photoUrl}
                  alt={event.photoAlt ?? event.eventName}
                  onError={() => setFailedSrc(event.photoUrl)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <AnimeEventEyes
                  eventId={event.id}
                  gazeRef={gazeRef}
                  reducedMotion={reducedMotion}
                />
              )}
            </div>

            {/* CLEAN NEAR-BLACK CHARCOAL INFORMATION PANEL */}
            <div className="bg-[#121214] px-6 py-6 sm:px-7">
              <h3
                id="event-detail-card-title"
                className="line-clamp-2 text-[20px] leading-snug font-semibold tracking-tight text-white sm:text-[22px]"
              >
                {event.eventName}
              </h3>

              <p className="mt-1 text-[13.5px] text-zinc-400">
                {event.location}
              </p>

              <p
                className="mt-4 text-[14.5px] font-semibold tracking-tight"
                style={{ color: palette.accentColor }}
              >
                {event.achievement}
              </p>

              <div className="mt-7 flex items-center justify-between gap-4">
                {event.date ? (
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[18px] leading-none font-semibold text-white">
                      {event.date.primary}
                    </span>
                    <span className="text-[13px] text-zinc-400">
                      {event.date.secondary}
                    </span>
                  </div>
                ) : (
                  <div />
                )}

                {hasCertificate ? (
                  <a
                    href={event.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/[0.04] px-3.5 py-2 text-[11px] font-semibold tracking-[0.1em] text-white uppercase transition hover:border-white/40 hover:bg-white/[0.09]"
                  >
                    <span>VIEW CERTIFICATE</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="Certificate link not available yet"
                    className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2 text-[11px] font-semibold tracking-[0.1em] text-zinc-500 uppercase"
                  >
                    <span>VIEW CERTIFICATE</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === "undefined") return null;
  return createPortal(modalContent, document.body);
}
