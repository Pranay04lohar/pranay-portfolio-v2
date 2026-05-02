import { experience } from "@/lib/data";

export default function Experience() {
  const job = experience[0];

  return (
    <section id="experience" className="py-32">
      <div className="max-w-5xl mx-auto px-6">

        {/* Section label */}
        <div className="flex items-center gap-4 mb-20">
          <span className="text-[#4ade80] text-xs tracking-widest uppercase shrink-0">
            01 / experience
          </span>
          <div className="flex-1 h-px bg-[#1f1f1f]" />
        </div>

        <div className="border border-[#1f1f1f] rounded-xl overflow-hidden">

          {/* Zone A — Role header */}
          <div className="px-10 py-8 border-b border-[#1a1a1a] bg-[#0f0f0f]">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
              <div>
                <h3 className="text-2xl font-bold text-[#e8e8e8] mb-3">
                  {job.role}
                </h3>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-base font-medium text-[#4ade80]">{job.company}</span>
                  <span className="text-[#2a2a2a]">·</span>
                  <span className="text-sm text-[#555]">Client: {job.client}</span>
                </div>
              </div>
              <div className="sm:text-right shrink-0 space-y-1.5">
                <div className="text-sm text-[#555]">{job.period}</div>
                <div className="text-xs text-[#333]">{job.location}</div>
              </div>
            </div>
          </div>

          {/* Zone B — Bullets with generous breathing room */}
          <div className="px-10 py-10 space-y-8">
            {job.bullets.map((bullet, i) => (
              <div key={i} className="flex gap-5">
                <span className="text-[#4ade80] shrink-0 mt-1 select-none">▸</span>
                <p className="text-sm text-[#999] leading-8 max-w-3xl">{bullet}</p>
              </div>
            ))}
          </div>

          {/* Zone C — Tags row, clearly separated */}
          <div className="px-10 py-6 border-t border-[#1a1a1a] bg-[#0d0d0d] flex flex-wrap gap-3">
            {job.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs text-[#555] border border-[#1f1f1f] px-3 py-1.5 rounded-full tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
