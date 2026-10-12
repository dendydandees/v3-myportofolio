import type { Photo } from "../../lib/photos";

/**
 * A collage seat in units of U (active frame height). `side` pins the seat to the active frame's left (-1) or
 * right (1) edge, with `dx` measured outward from that edge, so the inner seats overlap a tall active frame as
 * surely as a wide one. `side` 0 measures `dx` from the anchor.
 */
type Slot = { side: -1 | 0 | 1; dx: number; dy: number; h: number };

/**
 * Keyed by offset from active. Sides alternate, so following frames alone fill both flanks at the start of the
 * strip and preceding frames alone at the end; offsets 1 and 2 (and -1, -2) always overlap the active frame.
 */
const WIDE: Record<number, Slot> = {
  [-4]: { side: 1, dx: 0.55, dy: 0.06, h: 0.34 },
  [-3]: { side: -1, dx: -0.4, dy: 1.06, h: 0.42 },
  [-2]: { side: 1, dx: 0.02, dy: 0.34, h: 0.4 },
  [-1]: { side: -1, dx: 0.06, dy: -0.3, h: 0.42 },
  0: { side: 0, dx: 0, dy: 0, h: 1 },
  1: { side: 1, dx: 0.04, dy: -0.26, h: 0.52 },
  2: { side: -1, dx: 0, dy: 0.22, h: 0.48 },
  3: { side: 1, dx: -0.3, dy: 1.02, h: 0.5 },
  4: { side: -1, dx: 0.5, dy: -0.2, h: 0.3 },
};

// The active frame hangs from the title, so both neighbours sit below it.
const NARROW: Record<number, Slot> = {
  [-1]: { side: 0, dx: -0.55, dy: 1.15, h: 0.46 },
  0: { side: 0, dx: 0, dy: 0, h: 1 },
  1: { side: 0, dx: 0.5, dy: 0.75, h: 0.6 },
};

export const reach = (narrow: boolean) => (narrow ? 1 : 4);

function slot(d: number, orientation: Photo["orientation"], narrow: boolean): Slot {
  const r = reach(narrow);
  const base = (narrow ? NARROW : WIDE)[Math.max(-r, Math.min(r, d))];
  if (orientation === "landscape") return base;
  if (d !== 0) return { ...base, h: base.h * 1.25 };
  const grow = narrow ? 1.8 : 1.15;
  // A tall active frame grows away from its fixed edge: down from the title on phones, up from the strip on desktop.
  return { ...base, dy: ((narrow ? 1 : -1) * (grow - 1)) / 2, h: grow };
}

type PhotoShape = Pick<Photo, "orientation" | "width" | "height">;

/** Half the active frame's width, in units of U. */
export const halfWidth = (photo: PhotoShape, narrow: boolean) =>
  (slot(0, photo.orientation, narrow).h * photo.width) / photo.height / 2;

export type Anchor = { x: number; y: number; u: number; hw: number };
export type Seat = { x: number; y: number; w: number; h: number; z: number; opacity: number };

/** Box for a photo sitting `offset` frames from the playhead; fractional offsets interpolate between seats. */
export function seat(offset: number, photo: PhotoShape, anchor: Anchor, narrow: boolean): Seat {
  const k = Math.floor(offset);
  const t = offset - k;
  const a = slot(k, photo.orientation, narrow);
  const b = slot(k + 1, photo.orientation, narrow);
  const cx = (s: Slot) => (s.side ? s.side * (anchor.hw + s.dx) : s.dx);
  const lerp = (p: number, q: number) => p + (q - p) * t;
  const h = lerp(a.h, b.h) * anchor.u;
  const w = (h * photo.width) / photo.height;
  const dist = Math.abs(offset);
  return {
    x: anchor.x + lerp(cx(a), cx(b)) * anchor.u - w / 2,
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
