import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/portfolio";

export function ProjectGrid() {
  return (
    <section className="relative z-[1] py-32 px-6 desktop:px-10" id="projects">
      <div className="columns-1 desktop:columns-2 gap-6 max-w-[1600px] mx-auto space-y-6">
        {projects.map((p) => (
          <ProjectCard key={p.id} {...p} />
        ))}
      </div>

      <div className="mt-20 desktop:mt-32 flex justify-center">
        <a
          href="/projects"
          className="inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.1em] text-accent hover:text-accent-hover transition-colors group"
        >
          <span className="link-neon">View All Projects</span>
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
            &rarr;
          </span>
        </a>
      </div>
    </section>
  );
}
