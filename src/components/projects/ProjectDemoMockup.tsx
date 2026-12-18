"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  MapPin,
  PhoneCall,
  Radio,
  Shield,
  Sparkles,
  Terminal,
} from "lucide-react";
import { ProjectItem } from "@/data/types";

interface ProjectDemoMockupProps {
  demoType: ProjectItem["demoType"];
  compact?: boolean;
}

export function ProjectDemoMockup({
  demoType,
  compact = false,
}: ProjectDemoMockupProps) {
  const [sahyakTab, setSahyakTab] = useState<"sos" | "route" | "alerts">("sos");
  const [sosActive, setSosActive] = useState(false);

  const [ideaInput, setIdeaInput] = useState(
    "Automate repetitive campus queue check-ins"
  );
  const [ideaStep, setIdeaStep] = useState<number>(2);

  const [freelanceFilter, setFreelanceFilter] = useState<
    "all" | "shipped" | "review"
  >("all");

  if (demoType === "sahyak") {
    return (
      <div
        className={`relative mx-auto flex flex-col items-center ${
          compact ? "w-[250px]" : "w-[285px]"
        }`}
      >
        {/* Phone Frame */}
        <div className="relative w-full overflow-hidden rounded-[34px] border-[3px] border-white/25 bg-[#0b0b0f] p-3 shadow-[0_24px_70px_rgba(229,9,20,0.28)]">
          {/* Notch */}
          <div className="mx-auto mb-2.5 h-4 w-24 rounded-full bg-black border border-white/10" />

          {/* Simulated App Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-[#E50914]" />
              <span className="font-display text-lg tracking-wider text-white">
                SAHYAK
              </span>
            </div>
            <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[8px] text-amber-300">
              SIMULATED UI
            </span>
          </div>

          {/* Screen Body */}
          <div className="my-3 min-h-[255px] rounded-xl bg-[#121218] p-3">
            {sahyakTab === "sos" && (
              <div className="flex h-full flex-col items-center justify-between text-center">
                <p className="font-mono text-[10px] tracking-widest text-[#A0A0A0]">
                  RAPID RESPONSE MODULE (PLACEHOLDER)
                </p>

                <button
                  onClick={() => setSosActive((v) => !v)}
                  className={`my-4 flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 font-display text-2xl tracking-widest transition-all ${
                    sosActive
                      ? "animate-pulse border-white bg-[#E50914] text-white shadow-[0_0_40px_#E50914]"
                      : "border-[#E50914]/70 bg-[#E50914]/20 text-white hover:bg-[#E50914]/40"
                  }`}
                >
                  <AlertTriangle className="mb-1 h-6 w-6" />
                  {sosActive ? "ACTIVE" : "SOS"}
                </button>

                <div className="w-full rounded-lg border border-white/10 bg-black/50 p-2 text-left">
                  <p className="font-mono text-[9px] text-emerald-400">
                    {sosActive
                      ? "● Broadcasting simulated alert to guardians..."
                      : "○ Tap SOS to test simulated dispatch"}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#A0A0A0]">
                    Location sync &amp; escalation flow preview
                  </p>
                </div>
              </div>
            )}

            {sahyakTab === "route" && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[10px] font-mono text-sky-300">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> SAFE ROUTE PREVIEW
                  </span>
                  <span>MOCK MAP</span>
                </div>
                <div className="relative h-36 overflow-hidden rounded-lg border border-white/10 bg-[#08090d]">
                  <svg viewBox="0 0 200 120" className="h-full w-full">
                    <path
                      d="M15,95 Q60,35 110,65 T185,25"
                      fill="none"
                      stroke="#22C55E"
                      strokeWidth="3.5"
                      strokeDasharray="6 4"
                    />
                    <circle cx="15" cy="95" r="5" fill="#E50914" />
                    <circle cx="185" cy="25" r="5" fill="#38BDF8" />
                  </svg>
                  <span className="absolute bottom-2 left-2 rounded bg-black/75 px-2 py-0.5 font-mono text-[9px] text-white/80">
                    Editable feature showcase
                  </span>
                </div>
                <p className="text-[11px] text-[#A0A0A0]">
                  Designed to surface safer paths &amp; nearby help checkpoints.
                </p>
              </div>
            )}

            {sahyakTab === "alerts" && (
              <div className="space-y-2">
                <p className="font-mono text-[10px] tracking-wider text-[#A0A0A0]">
                  TRUSTED CIRCLE LOG (SIMULATED)
                </p>
                {[
                  { name: "Primary Contact", status: "Ready" },
                  { name: "Campus Security", status: "Standby" },
                  { name: "Live Telemetry", status: sosActive ? "Active" : "Idle" },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between rounded border border-white/10 bg-black/40 px-2.5 py-2 text-xs"
                  >
                    <span className="flex items-center gap-1.5 text-white">
                      <PhoneCall className="h-3 w-3 text-[#E50914]" />
                      {row.name}
                    </span>
                    <span className="font-mono text-[10px] text-emerald-400">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* App Bottom Tabs */}
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-white/5 p-1">
            {(["sos", "route", "alerts"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setSahyakTab(tab)}
                className={`rounded-lg py-1.5 font-mono text-[10px] font-bold uppercase transition ${
                  sahyakTab === tab
                    ? "bg-[#E50914] text-white"
                    : "text-[#A0A0A0] hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (demoType === "idea-ai") {
    const stages = ["Observation", "AI Scaffold", "Manual Debug", "Shipped"];
    return (
      <div className="w-full rounded-xl border border-white/15 bg-[#0e0f13] p-4 shadow-2xl">
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-400" />
            <span className="font-mono text-xs font-bold text-white">
              IDEA-TO-APP SANDBOX (PLACEHOLDER)
            </span>
          </div>
          <span className="rounded bg-amber-400/15 px-2 py-0.5 font-mono text-[9px] text-amber-300">
            INTERACTIVE MOCK
          </span>
        </div>

        <label className="block font-mono text-[10px] text-[#A0A0A0]">
          EVERYDAY PROBLEM OBSERVED:
        </label>
        <input
          type="text"
          value={ideaInput}
          onChange={(e) => setIdeaInput(e.target.value)}
          className="mt-1.5 w-full rounded border border-white/15 bg-black/60 px-3 py-2 text-xs text-white focus:border-[#E50914] focus:outline-none"
        />

        <div className="mt-4 grid grid-cols-4 gap-1.5">
          {stages.map((st, idx) => (
            <button
              key={st}
              onClick={() => setIdeaStep(idx)}
              className={`rounded px-2 py-2 font-mono text-[10px] transition ${
                ideaStep >= idx
                  ? "border border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                  : "border border-white/10 bg-white/5 text-[#A0A0A0]"
              }`}
            >
              {idx + 1}. {st}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-lg border border-white/10 bg-black/70 p-3 font-mono text-[11px] text-sky-300">
          <div className="flex items-center gap-1.5 text-[#A0A0A0]">
            <Terminal className="h-3.5 w-3.5 text-[#E50914]" />
            <span>engineering-loop.ts</span>
          </div>
          <p className="mt-2 text-white/90">
            &gt; Problem: &ldquo;{ideaInput || "Untitled idea"}&rdquo;
          </p>
          <p className="mt-1 text-emerald-400">
            &gt; Stage [{stages[ideaStep]}]: Human architecture + AI speed.
          </p>
        </div>
      </div>
    );
  }

  if (demoType === "freelance-ops") {
    const items = [
      { title: "Client Requirements & Wireflow", status: "shipped" },
      { title: "Core Interactive Workflow (Editable)", status: "shipped" },
      { title: "QA & Stakeholder Review", status: "review" },
    ].filter((i) => freelanceFilter === "all" || i.status === freelanceFilter);

    return (
      <div className="w-full rounded-xl border border-white/15 bg-[#0e0f13] p-4 shadow-2xl">
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
          <span className="font-mono text-xs font-bold text-white">
            FREELANCE DELIVERY CONSOLE (PLACEHOLDER)
          </span>
          <div className="flex gap-1">
            {(["all", "shipped", "review"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFreelanceFilter(f)}
                className={`rounded px-2 py-0.5 font-mono text-[9px] uppercase ${
                  freelanceFilter === f
                    ? "bg-[#E50914] text-white"
                    : "bg-white/5 text-[#A0A0A0]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {items.map((row) => (
            <div
              key={row.title}
              className="flex items-center justify-between rounded border border-white/10 bg-black/50 px-3 py-2.5"
            >
              <span className="text-xs text-white">{row.title}</span>
              <span className="flex items-center gap-1 font-mono text-[10px] text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {row.status.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ongoing-lab
  return (
    <div className="w-full rounded-xl border border-[#E50914]/35 bg-[#0d0e12] p-4 shadow-2xl">
      <div className="mb-3 flex items-center justify-between">
        <span className="flex items-center gap-2 font-mono text-xs font-bold text-white">
          <Radio className="h-4 w-4 animate-pulse text-[#E50914]" />
          SEMESTER 05 LIVE WORKBENCH
        </span>
        <span className="rounded bg-[#E50914]/20 px-2 py-0.5 font-mono text-[9px] text-[#E50914]">
          IN PROGRESS
        </span>
      </div>
      <div className="space-y-2 font-mono text-[11px] text-[#A0A0A0]">
        <p className="rounded border border-white/10 bg-black/50 px-3 py-2 text-white">
          [01] Freelance Engagement #2 — Placeholder slot for real project
        </p>
        <p className="rounded border border-white/10 bg-black/50 px-3 py-2 text-white">
          [02] Problem-Solving Application — Active development
        </p>
        <p className="rounded border border-dashed border-white/20 px-3 py-2 text-amber-300">
          [03] More chapters &amp; deployments incoming...
        </p>
      </div>
    </div>
  );
}
