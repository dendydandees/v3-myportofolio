import { experiences } from "@/data/portfolio";

export const metadata = {
  title: "Dendy Dharmawan — Curriculum Vitae",
  description: "Full curriculum vitae of Dendy Dharmawan — Software Engineer, Creative Developer, and Photographer.",
};

export default function CvPage() {
  return (
    <main className="relative z-[1] bg-bg min-h-screen pt-32 pb-24 px-6 desktop:px-10">
      <div className="max-w-[900px] mx-auto">
        {/* Header */}
        <div className="mb-16 border-b border-border pb-8">
          <h1 className="font-display text-[clamp(3rem,8vw,6rem)] font-bold leading-[0.85] tracking-[-0.04em] text-text mb-4">
            Dendy Dharmawan
          </h1>
          <p className="font-mono text-sm tracking-[0.15em] uppercase text-text opacity-60 mb-6">
            Software Engineer
          </p>
          <div className="flex flex-wrap gap-6 font-mono text-[0.75rem] text-text opacity-50">
            <span>dendydharmawanq@gmail.com</span>
            <span>Jember, Indonesia</span>
            <span>github.com/dendydandees</span>
          </div>
        </div>

        {/* Summary */}
        <section className="mb-16">
          <h2 className="font-display text-2xl font-bold uppercase tracking-[-0.02em] text-text mb-6">
            Summary
          </h2>
          <p className="font-body text-base leading-[1.7] text-text opacity-70">
            Senior software engineer with 8+ years of experience building developer tools,
            distributed systems, and real-time 3D applications. Led teams at Vercel, Stripe,
            Figma, and Google. Passionate about performance, creative technology, and the
            intersection of engineering and design.
          </p>
        </section>

        {/* Experience */}
        <section className="mb-16">
          <h2 className="font-display text-2xl font-bold uppercase tracking-[-0.02em] text-text mb-8">
            Experience
          </h2>
          <div className="space-y-10">
            {experiences.map((exp) => (
              <div key={exp.id} className="border-l-2 border-accent pl-6">
                <div className="flex flex-col desktop:flex-row desktop:items-baseline desktop:justify-between gap-1 mb-2">
                  <h3 className="font-display text-xl font-bold">{exp.company}</h3>
                  <span className="font-mono text-[0.75rem] text-text opacity-50 tracking-[0.1em]">
                    {exp.year}
                  </span>
                </div>
                <p className="font-mono text-[0.8rem] text-accent tracking-wider uppercase mb-3">
                  {exp.role}
                </p>
                <p className="font-body text-[0.95rem] text-text opacity-70 leading-[1.7] mb-3">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-[0.65rem] tracking-[0.05em] text-text opacity-50 border border-text/10 px-2 py-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-16">
          <h2 className="font-display text-2xl font-bold uppercase tracking-[-0.02em] text-text mb-8">
            Education
          </h2>
          <div className="space-y-6">
            <div className="border-l-2 border-accent pl-6">
              <div className="flex flex-col desktop:flex-row desktop:items-baseline desktop:justify-between gap-1 mb-1">
                <h3 className="font-display text-lg font-bold">Stanford University</h3>
                <span className="font-mono text-[0.75rem] text-text opacity-50 tracking-[0.1em]">
                  2012 — 2016
                </span>
              </div>
              <p className="font-mono text-[0.8rem] text-accent tracking-wider uppercase mb-1">
                B.S. Computer Science
              </p>
              <p className="font-body text-[0.9rem] text-text opacity-60 leading-[1.6]">
                Specialization in Human-Computer Interaction. Thesis on real-time collaborative
                editing systems.
              </p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="mb-16">
          <h2 className="font-display text-2xl font-bold uppercase tracking-[-0.02em] text-text mb-8">
            Skills
          </h2>
          <div className="grid grid-cols-1 desktop:grid-cols-3 gap-6">
            <div>
              <h4 className="font-mono text-[0.75rem] font-bold uppercase tracking-[0.15em] text-text opacity-50 mb-4">
                Languages
              </h4>
              <div className="flex flex-wrap gap-2">
                {["TypeScript", "Go", "Rust", "C++", "Ruby", "Python"].map((s) => (
                  <span key={s} className="font-mono text-[0.7rem] text-text opacity-70 border border-text/10 px-2 py-1">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-mono text-[0.75rem] font-bold uppercase tracking-[0.15em] text-text opacity-50 mb-4">
                Frontend
              </h4>
              <div className="flex flex-wrap gap-2">
                {["React", "Next.js", "Three.js", "WebGL", "GLSL", "WebAssembly"].map((s) => (
                  <span key={s} className="font-mono text-[0.7rem] text-text opacity-70 border border-text/10 px-2 py-1">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-mono text-[0.75rem] font-bold uppercase tracking-[0.15em] text-text opacity-50 mb-4">
                Infrastructure
              </h4>
              <div className="flex flex-wrap gap-2">
                {["Kubernetes", "AWS", "Docker", "gRPC", "Edge Runtime"].map((s) => (
                  <span key={s} className="font-mono text-[0.7rem] text-text opacity-70 border border-text/10 px-2 py-1">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Awards */}
        <section className="mb-16">
          <h2 className="font-display text-2xl font-bold uppercase tracking-[-0.02em] text-text mb-8">
            Recognition
          </h2>
          <div className="space-y-4">
            {[
              { title: "React Open Source Contributor of the Year", org: "React Conf", year: "2024" },
              { title: "WebGL Innovation Award", org: "WebGL Summit", year: "2023" },
              { title: "Best Developer Experience", org: "DevTools Awards", year: "2022" },
            ].map((award) => (
              <div key={award.title} className="flex flex-col desktop:flex-row desktop:items-baseline gap-1 desktop:gap-4 border-l-2 border-border pl-6 py-1">
                <span className="font-display text-base font-bold">{award.title}</span>
                <span className="font-mono text-[0.75rem] text-text opacity-50 tracking-[0.1em] uppercase">
                  {award.org} — {award.year}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Back to portfolio */}
        <div className="mt-20 pt-8 border-t border-border">
          <a
            href="/"
            className="inline-flex items-center gap-3 font-mono text-sm font-bold uppercase tracking-[0.1em] text-accent hover:text-accent-hover transition-colors"
          >
            <span>&larr;</span>
            <span>Back to Portfolio</span>
          </a>
        </div>
      </div>
    </main>
  );
}
