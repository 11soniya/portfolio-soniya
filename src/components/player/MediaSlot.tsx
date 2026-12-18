"use client";

import React from "react";
import { getMediaAsset } from "@/data/mediaConfig";

interface MediaSlotProps {
  mediaKey: string;
  className?: string;
  fallback: React.ReactNode;
  showBadge?: boolean;
}

/**
 * Renders real image/video when configured in `src/data/mediaConfig.ts`,
 * or falls back cleanly to a bespoke SVG/CSS cinematic environment.
 */
export function MediaSlot({
  mediaKey,
  className = "",
  fallback,
  showBadge = false,
}: MediaSlotProps) {
  const asset = getMediaAsset(mediaKey);

  if (asset.src) {
    if (asset.kind === "video") {
      return (
        <div className={`relative overflow-hidden ${className}`}>
          <video
            src={asset.src}
            poster={asset.posterSrc ?? undefined}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          />
        </div>
      );
    }

    return (
      <div className={`relative overflow-hidden ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset.src}
          alt={asset.placeholderLabel}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      data-media-placeholder={mediaKey}
    >
      {fallback}
      {showBadge && (
        <div className="pointer-events-none absolute top-3 left-3 z-20 rounded bg-black/60 px-2 py-0.5 font-mono text-[9px] tracking-[0.18em] text-white/55 backdrop-blur-sm">
          {asset.placeholderLabel}
        </div>
      )}
    </div>
  );
}
