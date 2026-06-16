"use client";

/**
 * About section — replaces the fashion manifesto.
 * 12-column editorial grid with personal intro.
 */
export function AboutSection() {
  return (
    <section className="relative z-[1] py-20 desktop:py-32">
      <div className="grid grid-cols-1 desktop:grid-cols-12 gap-8 desktop:gap-8 px-6 desktop:px-10 max-w-[1600px] mx-auto">
        <div className="desktop:col-span-4 pt-3 border-t border-text">
          <span className="font-mono text-xs font-medium tracking-widerer uppercase text-text opacity-50">
            About
          </span>
        </div>

        <div className="desktop:col-span-8">
          <p className="font-body text-[clamp(1.25rem,3vw,3rem)] font-medium leading-[1.15] uppercase tracking-[-0.01em] indent-[1.5rem] desktop:indent-[3rem]">
            Building the future{" "}
            <span className="text-text-deep">one commit at a time</span>.
            A software engineer who merges{" "}
            <span className="text-text-deep">technical precision</span> with
            creative vision across distributed systems, real-time 3D, and
            developer tooling.
          </p>

          <span className="block w-full h-px bg-border my-6" />

          <p className="font-body text-[clamp(1.25rem,3vw,3rem)] font-medium leading-[1.15] uppercase tracking-[-0.01em] indent-[1.5rem] desktop:indent-[3rem]">
            <span className="text-text-deep">No compromises.</span> Every
            line of code is a deliberate act of reduction. From the Chrome
            DevTools team to millions of developers at Vercel.
          </p>
        </div>
      </div>
    </section>
  );
}
