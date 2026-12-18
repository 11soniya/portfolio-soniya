"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  FileText,
  Layers,
  Mail,
  Play,
  X,
} from "lucide-react";
import { PROJECTS_DATA } from "@/data/projectsData";
import { SKILLS_DATA } from "@/data/progressionData";
import { ProjectItem } from "@/data/types";
import { useSeriesStore } from "@/store/useSeriesStore";
import { ProjectDemoMockup } from "./ProjectDemoMockup";

export function EngineeringArchive() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [filterCat, setFilterCat] = useState<string>("All");
  const selectedProjectId = useSeriesStore((s) => s.selectedProjectId);
  const setSelectedProjectId = useSeriesStore((s) => s.setSelectedProjectId);
  const playEpisode = useSeriesStore((s) => s.playEpisode);
  const setShowResumeModal = useSeriesStore((s) => s.setShowResumeModal);
  const setShowContactModal = useSeriesStore((s) => s.setShowContactModal);

  const filteredProjects =
    filterCat === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === filterCat);

  const safeActiveIdx = Math.min(
    activeIdx,
    Math.max(0, filteredProjects.length - 1)
  );
  const selectedProject: ProjectItem | undefined = PROJECTS_DATA.find(
    (p) => p.id === selectedProjectId
  );

  return (
    <div className="min-h-screen bg-[#080808] pt-28 pb-24 text-white sm:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Archive Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-[#E50914]">
              EXPLORE MODE • TECHNICAL SHOWCASE
            </p>
            <h1 className="mt-1 font-display text-5xl tracking-[0.08em] text-white sm:text-7xl">
              THE ENGINEERING ARCHIVE
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#A0A0A0]">
              Interactive demonstrations, architectures, hackathon builds,
              freelance shipments, and accumulated skills across Soniya&apos;s
              journey.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowResumeModal(true)}
              className="flex items-center gap-2 rounded bg-white px-4 py-2.5 text-xs font-extrabold tracking-wider text-black transition hover:bg-white/90"
            >
              <FileText className="h-4 w-4" />
              <span>RESUME</span>
            </button>
            <button
              onClick={() => setShowContactModal(true)}
              className="flex items-center gap-2 rounded bg-[#E50914] px-4 py-2.5 text-xs font-bold tracking-wider text-white transition hover:bg-[#f6121d]"
            >
              <Mail className="h-4 w-4" />
              <span>CONTACT</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {["All", "Hackathon", "Freelance", "Personal", "Experiment"].map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setFilterCat(cat);
                    setActiveIdx(0);
                  }}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs transition ${
                    filterCat === cat
                      ? "bg-[#E50914] font-bold text-white"
                      : "border border-white/15 bg-white/5 text-[#A0A0A0] hover:text-white"
                  }`}
                >
                  {cat.toUpperCase()}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                setActiveIdx(
                  (safeActiveIdx - 1 + filteredProjects.length) %
                    filteredProjects.length
                )
              }
              aria-label="Previous Project"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#E50914]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() =>
                setActiveIdx((safeActiveIdx + 1) % filteredProjects.length)
              }
              aria-label="Next Project"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#E50914]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* HORIZONTAL PERSPECTIVE-BASED 3D PROJECT CAROUSEL */}
        <div
          className="relative mt-10 flex h-[430px] items-center justify-center overflow-hidden sm:h-[470px]"
          style={{ perspective: "1300px" }}
        >
          {filteredProjects.map((project, idx) => {
            const offset = idx - safeActiveIdx;
            const isCenter = offset === 0;
            const absOffset = Math.abs(offset);

            return (
              <div
                key={project.id}
                onClick={() => {
                  if (isCenter) {
                    setSelectedProjectId(project.id);
                  } else {
                    setActiveIdx(idx);
                  }
                }}
                style={{
                  transform: `translateX(${offset * 290}px) translateZ(${
                    isCenter ? 40 : -absOffset * 130
                  }px) rotateY(${offset * -18}deg) scale(${
                    isCenter ? 1 : Math.max(0.75, 1 - absOffset * 0.12)
                  })`,
                  zIndex: 20 - absOffset,
                  opacity: absOffset > 2 ? 0 : isCenter ? 1 : 0.65,
                }}
                className={`absolute w-[300px] cursor-pointer overflow-hidden rounded-xl border transition-all duration-500 sm:w-[460px] ${
                  isCenter
                    ? "border-[#E50914] bg-[#121216] shadow-[0_30px_90px_rgba(229,9,20,0.28)]"
                    : "border-white/15 bg-[#0e0e11]"
                }`}
              >
                <div className="relative flex flex-col justify-between p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-[#E50914]/20 px-2.5 py-1 font-mono text-[10px] tracking-widest text-[#E50914]">
                      {project.category.toUpperCase()} •{" "}
                      {project.semesterIntroduced.toUpperCase()}
                    </span>
                    {project.featured && (
                      <span className="rounded bg-amber-400/20 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                        FEATURED #1
                      </span>
                    )}
                  </div>

                  <div className="my-6">
                    <h2 className="font-display text-4xl tracking-wider text-white sm:text-5xl">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0] sm:text-sm">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-white/75"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono text-[11px] text-white">
                      {isCenter
                        ? "CLICK SCREEN TO OPEN DEMO & SPECS →"
                        : "CLICK TO FOCUS"}
                    </span>
                    <Layers className="h-4 w-4 text-[#E50914]" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Direct Quick-Select Strip for Mobile & Accessibility */}
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {filteredProjects.map((project, idx) => (
            <button
              key={project.id}
              onClick={() => setActiveIdx(idx)}
              className={`rounded px-3 py-1.5 font-mono text-xs transition ${
                idx === safeActiveIdx
                  ? "bg-white font-bold text-black"
                  : "bg-white/5 text-[#A0A0A0] hover:text-white"
              }`}
            >
              {project.title}
            </button>
          ))}
        </div>

        {/* Accumulated Skills & Technologies Index */}
        <section className="mt-16 rounded-xl border border-white/10 bg-[#0d0d10] p-6 sm:p-8">
          <p className="font-mono text-[10px] tracking-[0.26em] text-[#E50914]">
            FULL STACK &amp; CAPABILITY INVENTORY
          </p>
          <h2 className="mt-1 font-display text-3xl tracking-wider text-white">
            ACCUMULATED SKILLS ACROSS SEMESTERS
          </h2>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {SKILLS_DATA.map((skill) => (
              <span
                key={skill.id}
                className="glass-panel-3d rounded-md px-3.5 py-2 text-xs font-semibold text-white"
              >
                {skill.label}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* IMMERSIVE PROJECT DETAIL EXPERIENCE */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[75] flex items-start justify-center overflow-y-auto bg-black/85 px-4 py-10 backdrop-blur-md"
            onClick={() => setSelectedProjectId(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-2xl border border-white/15 bg-[#101014] p-6 shadow-2xl sm:p-10"
            >
              <button
                onClick={() => setSelectedProjectId(null)}
                aria-label="Close Project Detail"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#E50914]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid items-start gap-8 lg:grid-cols-12">
                {/* Interactive Demonstration */}
                <div className="lg:col-span-5">
                  <ProjectDemoMockup demoType={selectedProject.demoType} />
                </div>

                {/* Full Project Specs */}
                <div className="space-y-4 lg:col-span-7">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.26em] text-[#E50914]">
                      {selectedProject.category.toUpperCase()} •{" "}
                      {selectedProject.semesterIntroduced.toUpperCase()}
                    </p>
                    <h2 className="mt-1 font-display text-5xl tracking-wider text-white">
                      {selectedProject.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#A0A0A0]">
                      {selectedProject.tagline}
                    </p>
                  </div>

                  <div className="grid gap-3 text-xs sm:grid-cols-2">
                    <div className="rounded border border-white/10 bg-black/40 p-3.5">
                      <p className="font-mono text-[10px] text-[#E50914]">
                        PROBLEM STATEMENT
                      </p>
                      <p className="mt-1 leading-relaxed text-white/85">
                        {selectedProject.problemStatement}
                      </p>
                    </div>
                    <div className="rounded border border-white/10 bg-black/40 p-3.5">
                      <p className="font-mono text-[10px] text-emerald-400">
                        SOLUTION
                      </p>
                      <p className="mt-1 leading-relaxed text-white/85">
                        {selectedProject.solution}
                      </p>
                    </div>
                  </div>

                  <div className="rounded border border-white/10 bg-black/40 p-3.5 text-xs">
                    <p className="font-mono text-[10px] text-sky-300">
                      SYSTEM ARCHITECTURE
                    </p>
                    <ul className="mt-1.5 space-y-1 text-white/85">
                      {selectedProject.architecture.map((line) => (
                        <li key={line}>• {line}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded border border-white/10 bg-black/40 p-3.5 text-xs">
                    <p className="font-mono text-[10px] text-amber-300">
                      PERSONAL CONTRIBUTION
                    </p>
                    <p className="mt-1 text-white/85">
                      {selectedProject.contribution}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-white/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links & Episode Jump */}
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold tracking-wider text-white hover:bg-white/15"
                    >
                      <Code2 className="h-4 w-4" />
                      <span>GITHUB REPO</span>
                    </a>
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded bg-white px-4 py-2 text-xs font-extrabold tracking-wider text-black hover:bg-white/90"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>LIVE APP</span>
                    </a>
                    <button
                      onClick={() => {
                        setSelectedProjectId(null);
                        playEpisode(selectedProject.episodeId, 0);
                      }}
                      className="flex items-center gap-2 rounded bg-[#E50914] px-4 py-2 text-xs font-bold tracking-wider text-white hover:bg-[#f6121d]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>WATCH EPISODE</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
