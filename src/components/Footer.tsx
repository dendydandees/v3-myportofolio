"use client";

export function Footer() {
  return (
    <footer className="relative z-[1] bg-bg border-t border-border pt-24 pb-16 px-6 desktop:px-10" id="contact">
      <div className="grid grid-cols-1 desktop:grid-cols-3 gap-10 desktop:gap-8 max-w-[1600px] mx-auto mb-16">
        <div>
          <h4 className="font-display text-xl font-bold uppercase tracking-[-0.02em] mb-5">
            Contact
          </h4>
          <ul className="space-y-2">
            <li>
              <a
                href="mailto:dendydharmawanq@gmail.com"
                className="font-body text-[0.9rem] text-text opacity-60 hover:opacity-100 hover:text-accent transition-all duration-300"
              >
                dendy@dharmawan.dev
              </a>
            </li>
            <li>
              <span className="font-body text-[0.9rem] text-text opacity-60">
                Jember, Indonesia
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl font-bold uppercase tracking-[-0.02em] mb-5">
            Social
          </h4>
          <ul className="space-y-2">
            {[{ name: "GitHub", url: "https://github.com/dendydandees" }, { name: "LinkedIn", url: "https://www.linkedin.com/in/dendy-dharmawan/" }].map((link) => (
              <li key={link.name}>
                  <a
                  href={link.url}
                  target="_blank"
                  className="font-body text-[0.9rem] text-text opacity-60 hover:opacity-100 hover:text-accent transition-all duration-300"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl font-bold uppercase tracking-[-0.02em] mb-5">
            Info
          </h4>
          <ul className="space-y-2">
            <li>
              <a
                href="/cv"
                className="font-body text-[0.9rem] text-text opacity-60 hover:opacity-100 hover:text-accent transition-all duration-300"
              >
                Curriculum Vitae
              </a>
            </li>
            <li>
              <span className="font-body text-[0.9rem] text-text opacity-60">
                Available for work
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border pt-12 desktop:relative max-w-[1600px] mx-auto">
        <span className="block desktop:block mb-4 desktop:mb-0 desktop:absolute desktop:top-12 desktop:right-0 font-mono text-[0.7rem] desktop:text-[0.7rem] text-xs tracking-[0.15em] uppercase text-text opacity-40">
          &copy; 2026 Dendy Dharmawan. All rights reserved.
        </span>
        <span className="block font-display text-[2.5rem] desktop:text-[clamp(3rem,8vw,8vw)] font-bold text-border leading-[0.8] tracking-[-0.05em] uppercase select-none">
          {"Dendy Dharmawan".split(" ").map((word, i) => (
            <span key={i} className="block" style={{ textIndent: i > 0 ? `${i * 0.5}em` : undefined }}>
              {word}
            </span>
          ))}
        </span>
      </div>
    </footer>
  );
}
