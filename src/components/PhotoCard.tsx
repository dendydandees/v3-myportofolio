import { Photo } from "@/data/portfolio";

export function PhotoCard({ title, location, year, aspect, gradient }: Photo) {
  const aspectClasses: Record<string, string> = {
    "4/5": "aspect-[4/5]",
    "3/4": "aspect-[3/4]",
    "16/9": "aspect-[16/9]",
    "1/1": "aspect-square",
    "21/9": "aspect-[21/9]",
  };

  return (
    <div className="relative overflow-hidden group z-[0] hover:z-[1] mb-6 break-inside-avoid">
      <div className={`relative overflow-hidden ${aspectClasses[aspect]}`}>
        <div
          className="absolute inset-0 transition-transform duration-[600ms] group-hover:scale-[1.05]"
          style={{
            background: gradient,
            filter: "grayscale(100%) contrast(1.3)",
            transitionTimingFunction: "cubic-bezier(0.165, 0.84, 0.44, 1)",
          }}
        />
        <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400">
          <span className="font-display text-lg font-bold text-bg">{title}</span>
          <span className="font-mono text-[0.7rem] text-neon tracking-[0.1em] uppercase mt-1">
            {location}, {year}
          </span>
        </div>
      </div>
    </div>
  );
}
