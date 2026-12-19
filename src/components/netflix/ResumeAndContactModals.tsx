"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, X } from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";
import { useSeriesStore } from "@/store/useSeriesStore";

function hasRealResumePdf(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.startsWith("#")) return false;
  return !trimmed.toLowerCase().includes("placeholder");
}

function GitHubMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px] fill-current"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.42.36.79 1.07.79 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px] fill-current"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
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
      setTimeout(() => setCopied(false), 2000);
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

      {/* EDITORIAL MINIMAL CONTACT OVERLAY */}
      <AnimatePresence>
        {showContactModal && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            onClick={() => setShowContactModal(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#080808]/95 px-6"
          >
            {/* Discreet Integrated Top-Right Close Control */}
            <button
              type="button"
              onClick={() => setShowContactModal(false)}
              aria-label="Close Contact"
              className="fixed top-6 right-6 flex h-9 w-9 items-center justify-center rounded-full text-white/50 transition-colors hover:bg-white/[0.06] hover:text-white focus:outline-none sm:top-8 sm:right-10"
            >
              <X className="h-4 w-4" />
            </button>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl py-8 text-left"
            >
              <div className="mb-4 h-[2px] w-7 bg-[#E50914]" />

              <p className="font-mono text-[10.5px] tracking-[0.3em] text-white/50 uppercase">
                LET&apos;S BUILD SOMETHING TOGETHER
              </p>

              <h2
                id="contact-modal-title"
                className="mt-2 font-display text-5xl leading-[0.94] tracking-[0.06em] text-white sm:text-6xl"
              >
                CONTACT SONIYA
              </h2>

              <p className="mt-3 text-sm text-[#8b8b92]">
                {PROFILE_DATA.contact.location}
              </p>

              {/* Editorial Contact Channels (No Boxes, Clean Hairline Separators) */}
              <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {/* Email Row with Direct Mailto + Intuitive Copy Feedback */}
                <div className="flex flex-wrap items-center justify-between gap-4 py-5">
                  <a
                    href={`mailto:${PROFILE_DATA.contact.email}`}
                    className="group flex items-center gap-3.5 text-white/85 transition-colors hover:text-white"
                  >
                    <Mail className="h-[18px] w-[18px] text-[#E50914] transition-transform duration-200 group-hover:scale-110" />
                    <div>
                      <span className="block font-mono text-[9.5px] tracking-[0.22em] text-white/40 uppercase">
                        EMAIL
                      </span>
                      <span className="mt-0.5 block text-[15px] font-medium tracking-tight text-white sm:text-base">
                        {PROFILE_DATA.contact.email}
                      </span>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10.5px] tracking-[0.16em] text-white/60 uppercase transition-colors hover:bg-white/[0.05] hover:text-white focus:outline-none"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, y: 3 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -3 }}
                          transition={{ duration: 0.16 }}
                          className="inline-flex items-center gap-1.5 text-emerald-400"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>COPIED</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, y: 3 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -3 }}
                          transition={{ duration: 0.16 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>COPY</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                {/* GitHub Editorial Link */}
                <a
                  href={PROFILE_DATA.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-5 transition-colors"
                >
                  <div className="flex items-center gap-3.5 text-white/75 transition-colors group-hover:text-white">
                    <GitHubMark />
                    <div>
                      <span className="block font-mono text-[9.5px] tracking-[0.22em] text-white/40 uppercase">
                        GITHUB
                      </span>
                      <span className="mt-0.5 block text-[15px] font-medium tracking-tight text-white/90 transition-colors group-hover:text-white sm:text-base">
                        github.com/11soniya
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E50914]" />
                </a>

                {/* LinkedIn Editorial Link */}
                <a
                  href={PROFILE_DATA.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-5 transition-colors"
                >
                  <div className="flex items-center gap-3.5 text-white/75 transition-colors group-hover:text-white">
                    <LinkedInMark />
                    <div>
                      <span className="block font-mono text-[9.5px] tracking-[0.22em] text-white/40 uppercase">
                        LINKEDIN
                      </span>
                      <span className="mt-0.5 block text-[15px] font-medium tracking-tight text-white/90 transition-colors group-hover:text-white sm:text-base">
                        in/soniya-dalal11
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E50914]" />
                </a>
              </div>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
