import type { Metadata } from "next";
import SectionLabel from "@/components/SectionLabel";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects — Sohaib Nasir",
  description:
    "6 projects across embedded systems, robotics, computer vision, NLP, and big data by Sohaib Nasir.",
};

export default function WorkPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">

      <div className="mb-12">
        <SectionLabel text="projects.json" />
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">All Projects</h1>
        <p className="text-[#9ca3af] text-sm max-w-lg leading-relaxed">
          6 projects across embedded systems, robotics, computer vision, NLP, and big data.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p) => (
          <ProjectCard key={p.id} p={p} showType />
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-[#1e1e1e] text-center">
        <p className="text-[#4b5563] text-xs font-mono">
          More on{" "}
          <a
            href="https://github.com/sohaibdk786"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#4ade80] hover:text-[#22c55e] transition-colors"
          >
            github.com/sohaibdk786
          </a>
        </p>
      </div>

    </div>
  );
}
