/**
 * Full-width "ribbon" section bounded by top and bottom borders (#D9D9D9).
 * Massive heading at 12vw in #61220F with tight tracking.
 *
 * All devices: words stack vertically with staggered indent (split-indented headline).
 */
export function CategoryDivider({ title }: { title: string }) {
  const words = title.split(" ");

  return (
    <div className="w-full border-t border-b border-border px-6 desktop:px-10 py-2 relative z-[1] overflow-hidden">
      <h2 className="font-display text-[clamp(4rem,12vw,12vw)] font-bold text-text-deep leading-[0.85] tracking-[-0.04em] uppercase">
        {words.map((word, i) => (
          <span
            key={i}
            className="block"
            style={{
              textIndent: i > 0 ? `${i * 0.9}em` : undefined,
            }}
          >
            {word}
          </span>
        ))}
      </h2>
    </div>
  );
}
