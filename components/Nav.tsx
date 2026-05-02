"use client";

import { useEffect, useState } from "react";
import { meta } from "@/lib/data";

const links = [
  { href: "#experience", label: "experience" },
  { href: "#projects", label: "projects" },
  { href: "#skills", label: "skills" },
  { href: "#contact", label: "contact" },
];

export default function Nav({ onTerminal }: { onTerminal: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-[#1f1f1f]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <a
          href="#top"
          className="text-sm font-semibold text-[#e8e8e8] tracking-tight hover:text-[#4ade80] transition-colors"
        >
          pranay<span className="text-[#4ade80]">.</span>
        </a>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-xs text-[#555] hover:text-[#e8e8e8] transition-colors tracking-wide"
              >
                {l.label}
              </a>
            ))}
          </div>

          <button
            onClick={onTerminal}
            title="Open terminal (Ctrl+K)"
            className="flex items-center gap-1.5 text-xs text-[#555] hover:text-[#4ade80] transition-colors border border-[#1f1f1f] hover:border-[#4ade80]/30 px-2.5 py-1 rounded"
          >
            <span className="text-[#4ade80]">$</span>
            <span>terminal</span>
            <span className="hidden sm:inline text-[10px] text-[#333] ml-1">⌃K</span>
          </button>

          <a
            href={meta.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs bg-[#111] border border-[#1f1f1f] hover:border-[#4ade80]/40 hover:text-[#4ade80] px-3 py-1 rounded transition-all"
          >
            resume
          </a>
        </div>
      </div>
    </nav>
  );
}
