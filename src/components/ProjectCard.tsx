"use client";

import { Project } from "@/data/portfolio";

export function ProjectCard({ name, description, tags, aspect, color }: Project) {
  const aspectClasses: Record<string, string> = {
    "4/5": "aspect-[4/5]",
    "3/4": "aspect-[3/4]",
    "16/9": "aspect-[16/9]",
    "1/1": "aspect-square",
    "21/9": "aspect-[21/9]",
  };

  return (
    <a href="#" className="block group/card relative z-[0] hover:z-[1] mb-6 break-inside-avoid">
      <div className={`relative overflow-hidden mb-5 ${aspectClasses[aspect]}`}>
        <div
          className="absolute inset-0 transition-transform duration-[600ms]"
          style={{
            background: color,
            filter: "grayscale(100%) contrast(1.3)",
            transitionTimingFunction: "cubic-bezier(0.165, 0.84, 0.44, 1)",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
          <svg viewBox="0 0 200 200" className="w-24 h-24 text-bg/50">
            <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="1" />
            <line x1="40" y1="100" x2="160" y2="100" stroke="currentColor" strokeWidth="1" />
            <line x1="100" y1="40" x2="100" y2="160" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
        <span className="badge-quick-view">View Project</span>
      </div>

      <div className="product-border">
        <h3 className="font-display text-lg font-bold uppercase tracking-[-0.02em] mb-1">
          {name}
        </h3>
        <p className="font-body text-[0.85rem] text-text opacity-60 leading-[1.6] mb-2">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-xs font-medium tracking-[0.1em] uppercase text-accent bg-accent/10 px-2 py-1.5"
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
  );
}
