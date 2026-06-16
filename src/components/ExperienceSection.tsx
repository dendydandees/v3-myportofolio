import { experiences } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section className="relative z-[1] py-24 px-6 desktop:px-10 bg-bg" id="experience">
      <div className="max-w-[1600px] mx-auto">
        {experiences.map((exp, i) => (
          <div
            key={exp.id}
            className={`grid grid-cols-1 desktop:grid-cols-[280px_1fr] gap-6 desktop:gap-12 py-12 border-b border-border/30 ${
              i === 0 ? "border-t border-border/30" : ""
            }`}
          >
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[0.75rem] tracking-[0.15em] text-accent">
                {exp.year}
              </span>
              <span className="font-display text-2xl font-bold">{exp.company}</span>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold mb-3">{exp.role}</h3>
              <p className="font-body text-[0.95rem] text-text opacity-70 leading-[1.7] mb-4 max-w-[600px]">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-[0.7rem] tracking-[0.05em] px-3 py-2 border border-text/10 text-text/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
