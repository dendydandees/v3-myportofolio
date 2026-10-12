import type { Photo } from "../../lib/photos";

type Slot = { dx: number; dy: number; h: number };

/** Collage seats in units of U (active frame height), centred on the anchor. Keyed by offset from active. */
const WIDE: Record<number, Slot> = {
  [-3]: { dx: -1.8, dy: 1.06, h: 0.34 },
  [-2]: { dx: -0.6, dy: 1.22, h: 0.46 },
  [-1]: { dx: -1.14, dy: -0.2, h: 0.6 },
  0: { dx: 0, dy: 0, h: 1 },
  1: { dx: 1.04, dy: 1.16, h: 0.6 },
  2: { dx: 1.32, dy: -0.3, h: 0.46 },
  3: { dx: 2.02, dy: 0.18, h: 0.34 },
};

const NARROW: Record<number, Slot> = {
  [-1]: { dx: -0.62, dy: -0.78, h: 0.5 },
  0: { dx: 0, dy: 0, h: 1 },
  1: { dx: 0.62, dy: 0.78, h: 0.5 },
};

export const reach = (narrow: boolean) => (narrow ? 1 : 3);

function slot(d: number, orientation: Photo["orientation"], narrow: boolean): Slot {
  const r = reach(narrow);
  const base = (narrow ? NARROW : WIDE)[Math.max(-r, Math.min(r, d))];
  if (orientation === "landscape") return base;
  const grow = d === 0 ? (narrow ? 1.8 : 1.15) : 1.25;
  // Tall active frame grows upward so its bottom edge stays clear of the strip.
  const dy = d === 0 ? (narrow ? 0 : -(grow - 1) / 2) : base.dy;
  return { dx: base.dx * 0.8, dy, h: base.h * grow };
}

export type Seat = { x: number; y: number; w: number; h: number; z: number; opacity: number };

/** Box for a photo sitting `offset` frames from the playhead; fractional offsets interpolate between seats. */
export function seat(
  offset: number,
  photo: Pick<Photo, "orientation" | "width" | "height">,
  anchor: { x: number; y: number; u: number },
  narrow: boolean,
): Seat {
  const k = Math.floor(offset);
  const t = offset - k;
  const a = slot(k, photo.orientation, narrow);
  const b = slot(k + 1, photo.orientation, narrow);
  const lerp = (p: number, q: number) => p + (q - p) * t;
  const h = lerp(a.h, b.h) * anchor.u;
  const w = (h * photo.width) / photo.height;
  const dist = Math.abs(offset);
  return {
    x: anchor.x + lerp(a.dx, b.dx) * anchor.u - w / 2,
    y: anchor.y + lerp(a.dy, b.dy) * anchor.u - h / 2,
    w,
    h,
    z: 100 - Math.round(dist * 10),
    opacity: Math.max(0, Math.min(1, reach(narrow) + 1 - dist)),
  };
}

export function stripCentres(photos: Pick<Photo, "width" | "height">[], thumbH: number, gap: number) {
  let x = 0;
  const widths: number[] = [];
  const centres: number[] = [];
  for (const p of photos) {
    const w = Math.round((thumbH * p.width) / p.height);
    widths.push(w);
    centres.push(x + w / 2);
    x += w + gap;
  }
  return { widths, centres, total: x - gap };
}

export function centreAt(centres: number[], p: number) {
  const i = Math.max(0, Math.min(centres.length - 1, Math.floor(p)));
  const j = Math.min(i + 1, centres.length - 1);
  return centres[i] + (centres[j] - centres[i]) * (p - i);
}
