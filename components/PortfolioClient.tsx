"use client";

import { useEffect, useState } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";
import Terminal from "@/components/Terminal";

export default function PortfolioClient() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      <Nav onTerminal={() => setTerminalOpen(true)} />
      <main className="space-y-0">
        <Hero />
        {/* Explicit section dividers — guaranteed gap regardless of section padding */}
        <div className="h-px bg-[#161616]" />
        <Experience />
        <div className="h-px bg-[#161616]" />
        <Projects />
        <div className="h-px bg-[#161616]" />
        <Skills />
      </main>
      <Footer />
      <Terminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  );
}
