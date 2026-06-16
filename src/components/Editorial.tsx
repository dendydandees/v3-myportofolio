/**
 * Editorial section — keeps the brutalist quote style.
 */
export function Editorial() {
  return (
    <section className="relative z-[1] py-24 px-6 desktop:px-10">
      <div className="grid desktop:grid-cols-12 gap-8 max-w-[1600px] mx-auto">
        <div className="hidden desktop:block desktop:col-span-4" />
        <div className="desktop:col-span-8">
          <span className="block font-mono text-xs tracking-widerer uppercase text-text opacity-50 mb-8">
            Philosophy
          </span>
          <blockquote className="font-display text-[clamp(1.75rem,3.5vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em] uppercase mb-8">
            &ldquo;The best code is{" "}
            <span className="text-accent">no code</span> — but until then,
            make it count.&rdquo;
          </blockquote>
          <p className="font-body text-base leading-[1.7] text-text opacity-70 max-w-[560px]">
            Every project is a negotiation between form and function. The
            goal is not to build the most complex system, but to build the
            right system — one that solves real problems and scales with
            intention.
          </p>
        </div>
      </div>
    </section>
  );
}
