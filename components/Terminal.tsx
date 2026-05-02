"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { terminalCommands } from "@/lib/data";
import { X } from "lucide-react";

interface Line {
  type: "input" | "output" | "error";
  text: string;
}

export default function Terminal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [history, setHistory] = useState<Line[]>([
    {
      type: "output",
      text: `Pranay Lohar — Portfolio Terminal v1.0
Type 'help' to see available commands.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const cmd = input.trim();
      if (!cmd) return;

      const newLines: Line[] = [{ type: "input", text: cmd }];
      const output = terminalCommands[cmd.toLowerCase()];

      if (cmd.toLowerCase() === "clear") {
        setHistory([{ type: "output", text: "Terminal cleared." }]);
        setInput("");
        return;
      }

      if (output) {
        newLines.push({ type: "output", text: output });
      } else {
        newLines.push({
          type: "error",
          text: `Command not found: '${cmd}'. Type 'help' for available commands.`,
        });
      }

      setHistory((prev) => [...prev, ...newLines]);
      setCmdHistory((prev) => [cmd, ...prev]);
      setHistIdx(-1);
      setInput("");
    },
    [input]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(histIdx + 1, cmdHistory.length - 1);
      setHistIdx(next);
      setInput(cmdHistory[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(histIdx - 1, -1);
      setHistIdx(next);
      setInput(next === -1 ? "" : (cmdHistory[next] ?? ""));
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="w-full max-w-2xl bg-[#0d0d0d] border border-[#2a2a2a] rounded-xl overflow-hidden shadow-2xl">
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1a1a1a] bg-[#111]">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
            <span className="text-xs text-[#555] ml-2">pranay — portfolio-terminal</span>
          </div>
          <button
            onClick={onClose}
            className="text-[#555] hover:text-[#e8e8e8] transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        {/* Output */}
        <div className="h-80 overflow-y-auto p-4 space-y-1.5 font-mono text-xs">
          {history.map((line, i) => (
            <div key={i}>
              {line.type === "input" ? (
                <div className="flex gap-2">
                  <span className="text-[#4ade80] shrink-0">❯</span>
                  <span className="text-[#e8e8e8]">{line.text}</span>
                </div>
              ) : line.type === "error" ? (
                <div className="text-[#f87171] pl-4">{line.text}</div>
              ) : (
                <pre className="text-[#888] pl-4 whitespace-pre-wrap leading-relaxed">
                  {line.text}
                </pre>
              )}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 px-4 py-3 border-t border-[#1a1a1a] bg-[#0d0d0d]"
        >
          <span className="text-[#4ade80] text-xs shrink-0">❯</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type a command..."
            className="flex-1 bg-transparent text-xs text-[#e8e8e8] outline-none placeholder:text-[#333] font-mono"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
          />
        </form>
      </div>
    </div>
  );
}
