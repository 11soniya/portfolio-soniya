"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Check, Code2, Copy, ExternalLink, Mail, X } from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";
import { useSeriesStore } from "@/store/useSeriesStore";

function hasRealResumePdf(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.startsWith("#")) return false;
  return !trimmed.toLowerCase().includes("placeholder");
}

export function ResumeAndContactModals() {
  const showResumeModal = useSeriesStore((s) => s.showResumeModal);
  const setShowResumeModal = useSeriesStore((s) => s.setShowResumeModal);
  const showContactModal = useSeriesStore((s) => s.showContactModal);
  const setShowContactModal = useSeriesStore((s) => s.setShowContactModal);

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!showResumeModal && !showContactModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showResumeModal) setShowResumeModal(false);
        if (showContactModal) setShowContactModal(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showResumeModal, showContactModal, setShowResumeModal, setShowContactModal]);

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE_DATA.contact.email).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const resumeUrl = hasRealResumePdf(PROFILE_DATA.contact.resumeUrl)
    ? PROFILE_DATA.contact.resumeUrl
    : null;

  return (
    <>
      {/* MINIMAL CINEMATIC RESUME SECTION */}
      <AnimatePresence>
        {showResumeModal && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            aria-label="Resume"
            role="dialog"
            aria-modal="true"
            onClick={() => setShowResumeModal(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#080808]/95 px-6 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setShowResumeModal(false)}
              aria-label="Close Resume"
              className="fixed top-6 right-6 flex h-9 w-9 items-center justify-center rounded-full text-white/50 transition-colors hover:bg-white/[0.06] hover:text-white focus:outline-none sm:top-8 sm:right-10"
            >
              <X className="h-4 w-4" />
            </button>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-w-2xl flex-col items-center py-12 text-center"
            >
              <h2 className="font-display text-5xl leading-none tracking-[0.12em] text-white sm:text-7xl">
                RESUME
              </h2>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
                A closer look at my experience, projects and technical skills.
              </p>

              <div className="mt-10">
                {resumeUrl ? (
                  <a
                    href={resumeUrl}
                    download="Soniya-Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-[4px] border border-white/15 bg-[#121215] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-white uppercase transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E50914]/75 hover:shadow-[0_12px_32px_rgba(229,9,20,0.2)]"
                  >
                    <span>DOWNLOAD RESUME</span>
                    <span className="text-[#E50914]" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className="inline-flex cursor-not-allowed items-center gap-2.5 rounded-[4px] border border-white/10 bg-[#121215]/70 px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-white/45 uppercase"
                  >
                    <span>DOWNLOAD RESUME</span>
                    <span aria-hidden="true">↗</span>
                  </span>
                )}
              </div>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* CONTACT MODAL */}
      <AnimatePresence>
        {showContactModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            onClick={() => setShowContactModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-xl border border-white/15 bg-[#101014] p-6 shadow-2xl sm:p-8"
            >
              <button
                onClick={() => setShowContactModal(false)}
                aria-label="Close Contact Modal"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#E50914]"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="font-mono text-[10px] tracking-[0.26em] text-[#E50914]">
                LET&apos;S BUILD SOMETHING TOGETHER
              </p>
              <h2 className="mt-1 font-display text-4xl tracking-wider text-white">
                CONTACT SONIYA
              </h2>
              <p className="mt-1 text-xs text-[#A0A0A0]">
                {PROFILE_DATA.contact.location} • Replace placeholder links in{" "}
                <code>src/data/profileData.ts</code>
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between rounded-lg border border-white/15 bg-black/50 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#E50914]" />
                    <span className="font-mono text-xs text-white">
                      {PROFILE_DATA.contact.email}
                    </span>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="flex items-center gap-1 rounded bg-white/10 px-2.5 py-1 font-mono text-[10px] text-white hover:bg-white/20"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" /> COPIED
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> COPY
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE_DATA.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-lg border border-white/15 bg-black/50 px-4 py-3 text-xs text-white transition hover:border-white/40"
                >
                  <span className="flex items-center gap-3">
                    <Code2 className="h-4 w-4 text-white" />
                    GitHub Profile
                  </span>
                  <ExternalLink className="h-4 w-4 text-[#A0A0A0]" />
                </a>

                <a
                  href={PROFILE_DATA.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-lg border border-white/15 bg-black/50 px-4 py-3 text-xs text-white transition hover:border-white/40"
                >
                  <span className="flex items-center gap-3">
                    <Briefcase className="h-4 w-4 text-sky-400" />
                    LinkedIn Profile
                  </span>
                  <ExternalLink className="h-4 w-4 text-[#A0A0A0]" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
