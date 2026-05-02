import { skills } from "@/lib/data";

const depth: Record<string, { label: string; dot: string; text: string }> = {
  core:    { label: "core",    dot: "bg-[#4ade80]", text: "text-[#4ade80]" },
  applied: { label: "applied", dot: "bg-[#60a5fa]", text: "text-[#60a5fa]" },
  familiar:{ label: "familiar",dot: "bg-[#a78bfa]", text: "text-[#a78bfa]" },
};

export default function Skills() {
  return (
    <section id="skills" className="py-28 border-t border-[#161616]">
      <div className="max-w-5xl mx-auto px-6">

        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="text-[#4ade80] text-xs tracking-widest uppercase shrink-0">
            03 / skills
          </span>
          <div className="flex-1 h-px bg-[#1f1f1f]" />
          {/* Legend */}
          <div className="hidden sm:flex items-center gap-5 shrink-0">
            {Object.values(depth).map((d) => (
              <span key={d.label} className="flex items-center gap-1.5 text-xs text-[#555]">
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${d.dot}`} />
                {d.label}
              </span>
            ))}
          </div>
        </div>

        {/* Skills grid — 2 col on sm, stacked on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {skills.map((cat) => {
            const d = depth[cat.depth];
            return (
              <div
                key={cat.category}
                className="border border-[#1f1f1f] rounded-lg p-6 hover:border-[#252525] transition-colors"
              >
                {/* Category header */}
                <div className="flex items-center gap-2.5 mb-5">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${d.dot}`} />
                  <h3 className="text-sm font-semibold text-[#d4d4d4]">
                    {cat.category}
                  </h3>
                  <span className={`ml-auto text-[10px] tracking-widest ${d.text}`}>
                    {d.label}
                  </span>
                </div>

                {/* Tags — readable size, comfortable spacing */}
                <div className="flex flex-wrap gap-2.5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs text-[#666] bg-[#0f0f0f] border border-[#1a1a1a] px-3 py-1.5 rounded hover:text-[#aaa] hover:border-[#252525] transition-colors cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Philosophy note */}
        <div className="mt-12 pt-8 border-t border-[#161616]">
          <p className="text-sm text-[#444] leading-relaxed max-w-2xl">
            <span className="text-[#4ade80] mr-1">$</span>
            Depth over breadth — labeled by what I&apos;ve shipped to production
            (core), applied in real projects (applied), or know conceptually (familiar).
          </p>
        </div>
      </div>
    </section>
  );
}
