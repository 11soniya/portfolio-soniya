"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { PROJECTS_DATA } from "@/data/projectsData";
import { ProjectItem } from "@/data/types";
import { useSeriesStore } from "@/store/useSeriesStore";
import { ProjectScrollShowcase } from "./ProjectScrollShowcase";

function formatCategoryMeta(project: ProjectItem) {
  const categoryMap: Record<ProjectItem["category"], string> = {
    Personal: "PERSONAL PROJECT",
    Freelance: "FREELANCE PROJECT",
    Hackathon: "HACKATHON PROJECT",
    Experiment: "EXPERIMENTAL PROJECT",
  };
  return `${categoryMap[project.category]} · ${project.semesterIntroduced.toUpperCase()}`;
}

function isDeployableLiveUrl(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!/^https?:\/\//i.test(trimmed)) return false;
  const lower = trimmed.toLowerCase();
  return !lower.includes("placeholder") && !lower.includes("example.com");
}

export function EngineeringArchive() {
  const selectedProjectId = useSeriesStore((s) => s.selectedProjectId);
  const setSelectedProjectId = useSeriesStore((s) => s.setSelectedProjectId);

  const selectedProject: ProjectItem | undefined = PROJECTS_DATA.find(
    (p) => p.id === selectedProjectId
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProjectId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject, setSelectedProjectId]);

  const cleanTechStack =
    selectedProject?.technologies.filter(
      (t) => t.trim().length > 0 && !t.toLowerCase().includes("editable")
    ) ?? [];

  const liveUrl = isDeployableLiveUrl(selectedProject?.liveUrl)
    ? selectedProject.liveUrl
    : null;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Standalone Pure-Black Pinned Vertical Project Showcase */}
      <ProjectScrollShowcase />

      {/* Minimal Editorial Project Detail Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedProjectId(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[75] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[900px] rounded-xl border border-white/10 bg-[#080808] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.92)] sm:p-9"
            >
              {/* Minimal Top-Right Close Icon */}
              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-white/50 transition-colors hover:bg-white/[0.06] hover:text-white focus:outline-none sm:top-5 sm:right-5"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Balanced Two-Column Editorial Layout */}
              <div className="grid items-center gap-7 md:grid-cols-12 md:gap-9">
                {/* LEFT — Clean Project Cover Preview */}
                <div className="md:col-span-6">
                  <div className="overflow-hidden rounded-lg bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={selectedProject.coverImage}
                      alt={selectedProject.title}
                      className="block h-auto w-full"
                    />
                  </div>
                </div>

                {/* RIGHT — Minimal Editorial Information */}
                <div className="flex flex-col items-start md:col-span-6 md:pr-4">
                  <p className="font-mono text-[10px] tracking-[0.22em] text-white/55 uppercase">
                    <span className="text-[#E50914]">●</span>{" "}
                    {formatCategoryMeta(selectedProject)}
                  </p>

                  <h2
                    id="project-modal-title"
                    className="mt-2.5 font-display text-4xl leading-[0.95] tracking-[0.04em] text-white sm:text-5xl"
                  >
                    {selectedProject.title}
                  </h2>

                  <p className="mt-3.5 text-sm leading-relaxed text-[#A0A0A0]">
                    {selectedProject.description ?? selectedProject.tagline}
                  </p>

                  {cleanTechStack.length > 0 && (
                    <div className="mt-5 w-full">
                      <p className="font-mono text-[10px] tracking-[0.22em] text-white/45 uppercase">
                        TECH STACK
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {cleanTechStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-white/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {liveUrl && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 inline-flex items-center gap-2 rounded-[4px] bg-[#E50914] px-5 py-2.5 text-xs font-bold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#f6121d]"
                    >
                      <span>VIEW LIVE PROJECT</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
