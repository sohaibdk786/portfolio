import type { Project } from "@/lib/data";

export default function ProjectCard({ p, showType = false }: { p: Project; showType?: boolean }) {
  return (
    <div className="bg-[#0f0f0f] border border-[#1e1e1e] rounded-lg p-5 flex flex-col hover:border-[#2a2a2a] transition-colors">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[11px] font-mono text-[#6b7280]">{p.category}</span>
        <span className="text-[#2a2a2a]">·</span>
        <span className="text-[11px] font-mono font-semibold" style={{ color: p.statusColor }}>
          {p.status}
        </span>
      </div>
      {showType && (
        <p className="text-[#4b5563] text-[10px] font-mono mb-2">{p.type}</p>
      )}
      <h3 className="text-white text-sm font-semibold mb-2">{p.title}</h3>
      <p className="text-[#6b7280] text-xs leading-relaxed flex-1 mb-4">{p.desc}</p>
      <div className="flex flex-wrap gap-1.5">
        {p.tags.map((tag) => (
          <span key={tag} className="text-[10px] bg-[#161616] text-[#9ca3af] px-2 py-0.5 rounded">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
