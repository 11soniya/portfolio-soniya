"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Check, Code2, Copy, ExternalLink, Mail, X } from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";
import { CGPA_HISTORY, SKILLS_DATA } from "@/data/progressionData";
import { useSeriesStore } from "@/store/useSeriesStore";

export function ResumeAndContactModals() {
  const showResumeModal = useSeriesStore((s) => s.showResumeModal);
  const setShowResumeModal = useSeriesStore((s) => s.setShowResumeModal);
  const showContactModal = useSeriesStore((s) => s.showContactModal);
  const setShowContactModal = useSeriesStore((s) => s.setShowContactModal);

  const [copied, setCopied] = useState(false);

  const latestCgpa = CGPA_HISTORY[CGPA_HISTORY.length - 1];

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE_DATA.contact.email).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <>
      {/* RESUME MODAL */}
      <AnimatePresence>
        {showResumeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-md"
            onClick={() => setShowResumeModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-white/15 bg-[#101014] p-6 shadow-2xl sm:p-8"
            >
              <button
                onClick={() => setShowResumeModal(false)}
                aria-label="Close Resume"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#E50914]"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="font-mono text-[10px] tracking-[0.26em] text-[#E50914]">
                CURRICULUM VITAE • EDITABLE SUMMARY
              </p>
              <h2 className="mt-1 font-display text-4xl tracking-wider text-white sm:text-5xl">
                {PROFILE_DATA.protagonistName.toUpperCase()} — RESUME
              </h2>
              <p className="mt-1 text-sm text-[#A0A0A0]">
                {PROFILE_DATA.resume.headline}
              </p>

              <div className="mt-6 space-y-5 text-sm">
                <div className="rounded-lg border border-white/10 bg-black/40 p-4">
                  <p className="font-mono text-[10px] tracking-widest text-[#E50914]">
                    EDUCATION
                  </p>
                  <p className="mt-1 font-semibold text-white">
                    {PROFILE_DATA.resume.education.degree}
                  </p>
                  <p className="text-xs text-[#A0A0A0]">
                    {PROFILE_DATA.resume.education.institution} •{" "}
                    {PROFILE_DATA.resume.education.timeline}
                  </p>
                  <p className="mt-2 font-mono text-xs text-amber-300">
                    Current CGPA: {latestCgpa.cgpa.toFixed(2)}{" "}
                    {latestCgpa.isPlaceholder ? "(Editable Placeholder)" : ""}
                  </p>
                </div>

                <div className="rounded-lg border border-white/10 bg-black/40 p-4">
                  <p className="font-mono text-[10px] tracking-widest text-[#E50914]">
                    HIGHLIGHTS &amp; COMPETITIONS
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-white/85">
                    {PROFILE_DATA.resume.achievements.map((ach) => (
                      <li key={ach}>• {ach}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-white/10 bg-black/40 p-4">
                  <p className="font-mono text-[10px] tracking-widest text-[#E50914]">
                    ACCUMULATED SKILLS
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {SKILLS_DATA.map((sk) => (
                      <span
                        key={sk.id}
                        className="rounded border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-white/85"
                      >
                        {sk.label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <span className="font-mono text-[11px] text-[#A0A0A0]">
                    Drop your PDF into /public/resume.pdf and update{" "}
                    <code>src/data/profileData.ts</code>
                  </span>
                  <a
                    href={PROFILE_DATA.contact.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded bg-[#E50914] px-4 py-2 text-xs font-bold tracking-wider text-white hover:bg-[#f6121d]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>OPEN PDF LINK</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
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
