// On mouse devices hover already peeks the info, so a mouse click must not also toggle it pinned.
document.addEventListener("click", (event) => {
  const summary = event.target instanceof Element ? event.target.closest("[data-archive-row] summary") : null;
  if (summary && event.detail > 0 && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    event.preventDefault();
  }
});

// Reveal work entries, archive rows, and footer lines once as they enter the viewport.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  document.documentElement.classList.add("reveal-ready");
  const entries = [...document.querySelectorAll<HTMLElement>("[data-work-entry]")];
  entries.forEach((el, i) => el.style.setProperty("--d", `${i * 60}ms`));
  const rows = [...document.querySelectorAll<HTMLElement>("[data-archive-row]")];
  rows.forEach((el, i) => el.style.setProperty("--d", `${i * 40}ms`));
  const footerLines = [...document.querySelectorAll<HTMLElement>("[data-footer-line]")];
  footerLines.forEach((el, i) => el.style.setProperty("--d", `${i * 80}ms`));
  const pending = new Set<HTMLElement>([...entries, ...rows, ...footerLines]);
  const reveal = (el: HTMLElement) => {
    pending.delete(el);
    el.classList.add("is-in");
    io.unobserve(el);
    if (!pending.size) removeEventListener("scroll", onScroll);
  };
  const io = new IntersectionObserver(
    (items) => {
      for (const item of items) {
        // A jump past an entry never intersects it, so anything already above the viewport counts as seen.
        if (!item.isIntersecting && item.boundingClientRect.bottom >= 0) continue;
        reveal(item.target as HTMLElement);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );
  entries.forEach((el) => io.observe(el));
  rows.forEach((el) => io.observe(el));
  footerLines.forEach((el) => io.observe(el));
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      for (const el of [...pending]) {
        if (el.getBoundingClientRect().bottom < 0) reveal(el);
      }
    });
  };
  if (pending.size) addEventListener("scroll", onScroll, { passive: true });
}

// Scramble every [data-scramble] heading and row title as it enters; the plain text is the no-JS state.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#*@&=<>";
  const DURATION_MS = 900;
  const io = new IntersectionObserver(
    (items) => {
      for (const item of items) {
        if (!item.isIntersecting) continue;
        io.unobserve(item.target);
        const target = item.target as HTMLElement;
        const shown = target.querySelector("[data-scramble-shown]");
        const text = target.dataset.scramble;
        if (!shown || !text) continue;
        const start = performance.now();
        let last = 0;
        const frame = (now: number) => {
          const t = (now - start) / DURATION_MS;
          if (t >= 1) {
            shown.textContent = text;
            return;
          }
          if (now - last > 45) {
            last = now;
            shown.textContent = [...text]
              .map((ch, i) => (ch === " " || i / text.length < t ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
              .join("");
          }
          requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      }
    },
    { threshold: 0, rootMargin: "0px 0px -8% 0px" },
  );
  document.querySelectorAll("[data-scramble]").forEach((el) => io.observe(el));
}
