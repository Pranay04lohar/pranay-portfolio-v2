"use client";

import { useEffect, useRef, useState } from "react";
import { meta, stats } from "@/lib/data";
import { ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/icons";
import Image from "next/image";

const roles = [
  "LLM Pipeline Engineer",
  "RAG Systems Builder",
  "Agentic AI Developer",
  "Backend + AI Engineer",
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    const target = roles[roleIdx];
    if (typing) {
      if (displayed.length < target.length) {
        timerRef.current = setTimeout(
          () => setDisplayed(target.slice(0, displayed.length + 1)),
          55
        );
      } else {
        timerRef.current = setTimeout(() => setTyping(false), 2200);
      }
    } else {
      if (displayed.length > 0) {
        timerRef.current = setTimeout(
          () => setDisplayed(displayed.slice(0, -1)),
          28
        );
      } else {
        setRoleIdx((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [displayed, typing, roleIdx]);

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-center grid-bg overflow-hidden pt-14"
    >
      {/* Subtle radial vignette */}
      <div className="pointer-events-none absolute inset-0 bg-radial-gradient" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(74,222,128,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-6 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-14 lg:items-center">

          {/* Left — intro content */}
          <div>
            {/* Status badge */}
            <div className="flex items-center gap-2 mb-8 animate-fade-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ade80] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4ade80]" />
              </span>
              <span className="text-xs text-[#4ade80] tracking-widest uppercase">
                Open to SDE / AI Engineer roles
              </span>
            </div>

            {/* Name */}
            <h1
              className="text-5xl sm:text-6xl font-bold tracking-tight text-[#e8e8e8] leading-none mb-4 animate-fade-up"
              style={{ animationDelay: "0.05s" }}
            >
              Pranay Lohar
            </h1>

            {/* Typewriter role */}
            <div
              className="h-10 flex items-center mb-6 animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              <span className="text-xl sm:text-2xl text-[#4ade80] font-semibold">
                {displayed}
              </span>
              <span className="cursor-blink" />
            </div>

            {/* Positioning */}
            <p
              className="text-sm sm:text-base text-[#888] leading-relaxed mb-10 animate-fade-up"
              style={{ animationDelay: "0.15s" }}
            >
              I build production AI systems — LLM orchestration layers, hierarchical
              intent pipelines, and RAG architectures that handle real traffic.
              Currently shipping voice AI agents at{" "}
              <span className="text-[#e8e8e8]">Nurix AI</span>.
            </p>

            {/* Metrics */}
            <div
              className="grid grid-cols-2 gap-3 mb-10 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="border border-[#1f1f1f] rounded p-3 hover:border-[#4ade80]/30 hover:bg-[#4ade80]/[0.03] transition-all cursor-default"
                >
                  <div className="text-xl sm:text-2xl font-bold text-[#4ade80]">
                    {s.value}
                  </div>
                  <div className="text-[10px] text-[#555] mt-0.5 leading-snug">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div
              className="flex flex-wrap items-center gap-3 animate-fade-up"
              style={{ animationDelay: "0.25s" }}
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 h-11 bg-[#4ade80] text-[#0a0a0a] text-sm font-semibold px-5 rounded hover:bg-[#22c55e] transition-colors"
              >
                View Projects
              </a>
              <a
                href={meta.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 border border-[#2a2a2a] text-sm px-5 rounded hover:border-[#4ade80]/40 hover:text-[#4ade80] transition-all"
              >
                Resume <ExternalLink size={13} />
              </a>

              <div className="flex items-center gap-2.5 ml-1">
                {[
                  { href: meta.github, Icon: GithubIcon, label: "GitHub" },
                  { href: meta.linkedin, Icon: LinkedinIcon, label: "LinkedIn" },
                  { href: meta.twitter, Icon: XIcon, label: "Twitter" },
                ].map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-11 h-11 flex items-center justify-center border border-[#1f1f1f] rounded hover:border-[#4ade80]/40 hover:text-[#4ade80] transition-all text-[#555]"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — profile photo */}
          <div
            className="animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="relative">
              <div className="absolute -inset-px rounded-2xl border border-[#4ade80]/20" />
              <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-[#4ade80]/50 rounded-tr-lg" />
              <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-[#4ade80]/50 rounded-bl-lg" />
              <Image
                src="/pranay.jpg"
                alt="Pranay Lohar"
                width={600}
                height={750}
                className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-500 w-full h-auto"
                priority
              />
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#333]">
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-[#333]" />
        <span className="text-[10px] tracking-widest">scroll</span>
      </div>
    </section>
  );
}
