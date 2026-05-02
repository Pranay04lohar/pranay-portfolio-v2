"use client";

import { useState } from "react";
import { projects } from "@/lib/data";
import { ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { GithubIcon } from "@/components/icons";

const TABS = ["overview", "architecture", "tradeoffs", "code"] as const;

export default function Projects() {
  const [expanded, setExpanded] = useState<string | null>("geollm");
  const [activeTab, setActiveTab] = useState<Record<string, string>>({});

  const getTab = (id: string) => activeTab[id] ?? "overview";
  const setTab = (id: string, tab: string) =>
    setActiveTab((prev) => ({ ...prev, [id]: tab }));

  return (
    <section id="projects" className="py-32">
      <div className="max-w-5xl mx-auto px-6">

        {/* Section label */}
        <div className="flex items-center gap-4 mb-20">
          <span className="text-[#4ade80] text-xs tracking-widest uppercase shrink-0">
            02 / projects
          </span>
          <div className="flex-1 h-px bg-[#1f1f1f]" />
          <span className="text-[10px] text-[#333] shrink-0">click card to expand</span>
        </div>

        {/* Cards — 8px more gap than before */}
        <div className="space-y-8">
          {projects.map((p) => {
            const open = expanded === p.id;
            const tab = getTab(p.id);

            return (
              <div
                key={p.id}
                className={`border rounded-xl overflow-hidden transition-colors ${
                  open ? "border-[#2a2a2a]" : "border-[#1f1f1f] hover:border-[#252525]"
                }`}
              >

                {/* ── ZONE 1: Card summary (always visible) ── */}
                <div className="px-8 sm:px-10 py-8 sm:py-10">

                  {/* Title row */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-2xl font-bold text-[#e8e8e8] tracking-tight">
                        {p.name}
                      </h3>
                      <span className="text-xs text-[#4ade80] border border-[#4ade80]/25 bg-[#4ade80]/5 px-2.5 py-1 rounded-full tracking-wide">
                        {p.status}
                      </span>
                      <span className="text-sm text-[#444]">{p.period}</span>
                    </div>
                    <button
                      onClick={() => setExpanded(open ? null : p.id)}
                      aria-label={open ? "Collapse" : "Expand"}
                      className="shrink-0 w-10 h-10 flex items-center justify-center rounded-lg border border-[#1f1f1f] text-[#555] hover:text-[#e8e8e8] hover:border-[#2a2a2a] transition-all"
                    >
                      {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>

                  {/* Tagline */}
                  <p className="text-base text-[#777] leading-relaxed mb-8">
                    {p.tagline}
                  </p>

                  {/* Metrics — clearly separated row */}
                  <div className="flex flex-wrap gap-8 pb-8 mb-8 border-b border-[#1a1a1a]">
                    {p.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="text-2xl font-bold text-[#4ade80] leading-none mb-2">
                          {m.value}
                        </div>
                        <div className="text-xs text-[#555] leading-snug max-w-[130px]">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-3 flex-wrap">
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-11 px-5 bg-[#4ade80] text-[#0a0a0a] text-sm font-semibold rounded-lg hover:bg-[#22c55e] transition-colors"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-11 px-5 border border-[#2a2a2a] text-sm text-[#aaa] rounded-lg hover:border-[#4ade80]/30 hover:text-[#e8e8e8] transition-all"
                    >
                      <GithubIcon size={14} />
                      GitHub
                    </a>
                    <button
                      onClick={() => setExpanded(open ? null : p.id)}
                      className="h-11 px-5 text-sm text-[#555] border border-[#1f1f1f] rounded-lg hover:text-[#888] hover:border-[#2a2a2a] transition-all"
                    >
                      {open ? "Hide case study" : "Case study ↓"}
                    </button>
                  </div>
                </div>

                {/* ── ZONE 2: Expanded panel ── */}
                {open && (
                  <div>

                    {/* ZONE 2A: Tech stack — distinct background, generous padding */}
                    <div className="border-t border-[#1a1a1a] bg-[#0c0c0c] px-10 py-8">
                      <div className="text-[10px] text-[#4ade80] tracking-widest uppercase mb-5">
                        Tech Stack
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {p.stack.map((t) => (
                          <span
                            key={t}
                            className="text-xs bg-[#111] border border-[#1f1f1f] text-[#777] px-3 py-1.5 rounded-lg"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* ZONE 2B: Tab navigation — its own row, clearly a nav element */}
                    <div className="border-t border-[#161616] bg-[#080808]">
                      <div className="flex px-10">
                        {TABS.map((t) => (
                          <button
                            key={t}
                            onClick={() => setTab(p.id, t)}
                            className={`py-5 px-6 text-xs tracking-widest uppercase border-b-2 transition-colors -mb-px ${
                              tab === t
                                ? "border-[#4ade80] text-[#4ade80]"
                                : "border-transparent text-[#444] hover:text-[#666]"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* ZONE 2C: Tab content — white space is intentional */}
                    <div className="border-t border-[#161616] bg-[#0a0a0a] px-10 py-10">

                      {tab === "overview" && (
                        <div className="space-y-10">
                          <div>
                            <div className="text-[10px] text-[#4ade80] tracking-widest uppercase mb-5">
                              Problem
                            </div>
                            <p className="text-sm text-[#888] leading-8 max-w-3xl">
                              {p.problem}
                            </p>
                          </div>
                          <div className="h-px bg-[#161616]" />
                          <div>
                            <div className="text-[10px] text-[#4ade80] tracking-widest uppercase mb-5">
                              Approach
                            </div>
                            <p className="text-sm text-[#888] leading-8 max-w-3xl">
                              {p.approach}
                            </p>
                          </div>
                        </div>
                      )}

                      {tab === "architecture" && (
                        <div>
                          <div className="text-[10px] text-[#4ade80] tracking-widest uppercase mb-6">
                            System Architecture
                          </div>
                          <pre className="text-xs text-[#777] bg-[#070707] border border-[#1a1a1a] rounded-xl p-8 overflow-x-auto leading-7 font-mono whitespace-pre">
                            {p.architecture}
                          </pre>
                        </div>
                      )}

                      {tab === "tradeoffs" && (
                        <div className="space-y-6">
                          {p.tradeoffs.map((t, i) => (
                            <div
                              key={i}
                              className="border border-[#1a1a1a] rounded-xl bg-[#0d0d0d]"
                            >
                              {/* Decision header */}
                              <div className="px-8 py-6 border-b border-[#1a1a1a]">
                                <div className="text-base font-semibold text-[#d4d4d4]">
                                  {t.decision}
                                </div>
                              </div>
                              {/* Why / Cost body */}
                              <div className="px-8 py-6 space-y-5">
                                <div className="flex gap-6">
                                  <span className="text-xs text-[#4ade80] shrink-0 w-10 pt-1 tracking-wide">
                                    Why
                                  </span>
                                  <span className="text-sm text-[#777] leading-7">{t.why}</span>
                                </div>
                                <div className="flex gap-6">
                                  <span className="text-xs text-[#f97316] shrink-0 w-10 pt-1 tracking-wide">
                                    Cost
                                  </span>
                                  <span className="text-sm text-[#777] leading-7">{t.cost}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {tab === "code" && (
                        <div>
                          <div className="flex items-center justify-between mb-6">
                            <div className="text-sm text-[#888] max-w-xl">
                              {p.codeSnippet.label}
                            </div>
                            <span className="text-xs text-[#444] border border-[#1f1f1f] px-3 py-1.5 rounded-lg font-mono shrink-0 ml-4">
                              {p.codeSnippet.lang}
                            </span>
                          </div>
                          <pre className="text-xs text-[#888] bg-[#070707] border border-[#1a1a1a] rounded-xl p-8 overflow-x-auto leading-7 font-mono">
                            <code>{p.codeSnippet.code}</code>
                          </pre>
                        </div>
                      )}

                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
