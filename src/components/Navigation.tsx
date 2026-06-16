"use client";

import { useState } from "react";

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
    document.body.style.overflow = !menuOpen ? "hidden" : "";
  };

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = "";
  };

  const navLinks = [
    { label: "Projects", href: "/projects" },
    { label: "Photography", href: "/gallery" },
    { label: "CV", href: "/cv" },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full z-[100] flex items-center justify-between px-6 py-6 desktop:px-10"
        style={{ mixBlendMode: "difference" }}
      >
        <a
          href="/"
          className="font-display text-[24px] font-bold uppercase tracking-[-0.02em] text-nav-text"
        >
          Dendy
        </a>

        <div className="hidden desktop:flex items-center gap-12">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="link-neon text-nav-text text-sm font-medium tracking-wider uppercase"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button
            aria-label="Menu"
            className="flex desktop:hidden flex-col gap-[5px] bg-transparent border-none cursor-pointer p-2 z-[200]"
            onClick={toggleMenu}
          >
            <span
              className={`block w-[26px] h-[2px] bg-nav-text transition-transform duration-300 origin-center ${
                menuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block w-[26px] h-[2px] bg-nav-text transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-[26px] h-[2px] bg-nav-text transition-transform duration-300 origin-center ${
                menuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[99] bg-dark-bg flex flex-col items-center justify-center gap-6 transition-opacity duration-400 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={closeMenu}
            className="font-display text-[clamp(2rem,6vw,3.5rem)] font-bold text-bg uppercase tracking-[-0.03em] hover:text-neon transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
