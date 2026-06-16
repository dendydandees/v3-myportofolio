import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/portfolio";

export const metadata = {
  title: "Dendy Dharmawan — All Projects",
  description: "Complete collection of projects by Dendy Dharmawan — NebulaOS, Prism Studio, Flux Pipeline, Synth Wave, and more.",
};

export default function ProjectsPage() {
  return (
    <main className="relative z-[1] bg-bg min-h-screen pt-32 pb-24 px-6 desktop:px-10">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-20 border-b border-border pb-8">
          <h1 className="font-display text-[clamp(3rem,8vw,6rem)] font-bold leading-[0.85] tracking-[-0.04em] text-text mb-4">
            <span className="block">Selected</span>
            <span className="block" style={{ textIndent: "0.9em" }}>Projects</span>
          </h1>
          <p className="font-mono text-sm tracking-[0.15em] uppercase text-text opacity-50">
            A curated collection of work
          </p>
        </div>

        {/* Grid */}
        <div className="columns-1 desktop:columns-2 gap-6 space-y-6">
          {projects.map((p) => (
            <ProjectCard key={p.id} {...p} />
          ))}
        </div>

        {/* Back to home */}
        <div className="mt-20 pt-8 border-t border-border">
          <a
            href="/"
            className="inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.1em] text-accent hover:text-accent-hover transition-colors"
          >
            <span>&larr;</span>
            <span className="link-neon">Back to Portfolio</span>
          </a>
        </div>
      </div>
    </main>
  );
}
