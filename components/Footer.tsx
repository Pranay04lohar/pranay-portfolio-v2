import { meta } from "@/lib/data";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/icons";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-[#161616] pt-28 pb-12">
      <div className="max-w-5xl mx-auto px-6">

        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="text-[#4ade80] text-xs tracking-widest uppercase shrink-0">
            04 / contact
          </span>
          <div className="flex-1 h-px bg-[#1f1f1f]" />
        </div>

        {/* Main contact block */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#e8e8e8] leading-tight mb-5">
              Let&apos;s build something
              <br />
              <span className="text-[#4ade80]">production-grade</span>.
            </h2>
            <p className="text-sm text-[#555] max-w-sm leading-7">
              Open to SDE and AI engineer roles. I respond to thoughtful
              messages about real engineering problems.
            </p>
          </div>

          {/* Contact links — labeled, discoverable */}
          <div className="space-y-5 shrink-0">
            <a
              href={`mailto:${meta.email}`}
              className="flex items-center gap-3 h-11 px-5 border border-[#1f1f1f] rounded text-sm text-[#888] hover:border-[#4ade80]/30 hover:text-[#4ade80] transition-all w-fit"
            >
              <Mail size={15} />
              {meta.email}
            </a>

            <div className="flex items-center gap-3">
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
                  className="inline-flex items-center gap-2 h-10 px-4 border border-[#1f1f1f] rounded text-xs text-[#555] hover:border-[#4ade80]/30 hover:text-[#e8e8e8] transition-all"
                >
                  <Icon size={13} />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer bar */}
        <div className="mt-20 pt-6 border-t border-[#161616] flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-xs text-[#333]">
            © 2026 Pranay Lohar
          </span>
          <span className="text-xs text-[#333]">
            <kbd className="border border-[#222] px-1.5 py-0.5 rounded text-[10px]">Ctrl</kbd>
            {" + "}
            <kbd className="border border-[#222] px-1.5 py-0.5 rounded text-[10px]">K</kbd>
            {" "}to open terminal
          </span>
        </div>
      </div>
    </footer>
  );
}
