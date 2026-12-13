import type { Photo } from "../../lib/photos";

/**
 * A desktop collage seat in units of U (active frame height), pinned to the active frame's left (-1) or right (1)
 * edge with `dx` measured outward from that edge, so the inner seats overlap a tall active frame as surely as a wide one.
 */
type Slot = { side: -1 | 1; dx: number; dy: number; h: number };

/**
 * Keyed by offset from active. Sides alternate, so following frames alone fill both flanks at the start of the
 * strip and preceding frames alone at the end; offsets 1 and 2 (and -1, -2) always overlap the active frame.
 * As the playhead advances each photo glides seat to seat through this table, so the collage keeps rolling.
 */
const WIDE: Record<number, Slot> = {
  [-4]: { side: 1, dx: 0.55, dy: -0.32, h: 0.34 },
  [-3]: { side: -1, dx: -0.4, dy: 0.68, h: 0.42 },
  [-2]: { side: 1, dx: 0.02, dy: -0.04, h: 0.4 },
  [-1]: { side: -1, dx: 0.06, dy: -0.68, h: 0.42 },
  1: { side: 1, dx: 0.04, dy: -0.64, h: 0.52 },
  2: { side: -1, dx: 0, dy: -0.16, h: 0.48 },
  3: { side: 1, dx: -0.3, dy: 0.64, h: 0.5 },
  4: { side: -1, dx: 0.5, dy: -0.58, h: 0.3 },
};

/**
 * Phones: one neighbour per side staggers down the band between the active frame and the strip, the right one
 * tucked under the active frame, the left one standing on the floor. ±2 take the empty side at the ends of the strip.
 */
const NARROW: Record<number, -1 | 1> = { [-2]: 1, [-1]: -1, 1: 1, 2: -1 };

export const reach = (narrow: boolean) => (narrow ? 2 : 4);

type PhotoShape = Pick<Photo, "orientation" | "width" | "height">;

/** The active frame's height in units of U. A tall one grows away from its fixed edge: down from the title on phones, up from the strip on desktop. */
export const activeHeight = (photo: PhotoShape, narrow: boolean) =>
  photo.orientation === "landscape" ? 1 : narrow ? 1.8 : 1.4;

/** Half the active frame's width, in units of U. */
export const halfWidth = (photo: PhotoShape, narrow: boolean) =>
  (activeHeight(photo, narrow) * photo.width) / photo.height / 2;

/**
 * `x`, `y`: centre of a 1 U active frame. `hw`, `ah`: the active frame's half-width and height in U, eased across
 * the playhead. `before`, `after`: frames on either side of the playhead. `floor`: lowest y the collage reaches.
 * `plate`: the title plate floating over the desktop collage.
 */
export type Anchor = {
  x: number;
  y: number;
  u: number;
  width: number;
  hw: number;
  ah: number;
  before: number;
  after: number;
  floor: number;
  plate: Box | null;
};
type Box = { x: number; y: number; w: number; h: number };
export type Seat = { x: number; y: number; w: number; h: number; z: number; opacity: number };

const GUTTER = 16;
/** Most of a neighbour's on-stage area the title plate may cover. */
const COVER = 0.15;
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

/** Centre and height in px of the integer seat `k`. */
function place(k: number, photo: PhotoShape, anchor: Anchor, narrow: boolean) {
  const { x, y, u } = anchor;
  if (k === 0) {
    const h = activeHeight(photo, narrow) * u;
    return { cx: x, cy: narrow ? y - u / 2 + h / 2 : y, h };
  }
  if (narrow) {
    const side = NARROW[clamp(k, -2, 2)];
    const tuck = 0.2 * u;
    const top = y - u / 2 + anchor.ah * u - tuck;
    // Two staggered neighbours together span the band, overlapping each other by a gutter.
    const h = Math.max(u / 2, (anchor.floor - top + GUTTER) / 2);
    const w = (h * photo.width) / photo.height;
    return { cx: side < 0 ? GUTTER + w / 2 : anchor.width - GUTTER - w / 2, cy: side < 0 ? anchor.floor - h / 2 : top + h / 2, h };
  }
  const s = WIDE[clamp(k, -4, 4)];
  const h = s.h * u * (photo.orientation === "landscape" ? 1 : 1.25);
  return { cx: x + s.side * (anchor.hw + s.dx) * u, cy: y + s.dy * u, h };
}

/** Box for a photo sitting `offset` frames from the playhead; fractional offsets interpolate between seats. */
export function seat(offset: number, photo: PhotoShape, anchor: Anchor, narrow: boolean): Seat {
  const k = Math.floor(offset);
  const t = offset - k;
  const a = place(k, photo, anchor, narrow);
  const b = place(k + 1, photo, anchor, narrow);
  const lerp = (p: number, q: number) => p + (q - p) * t;
  const h = lerp(a.h, b.h);
  const w = (h * photo.width) / photo.height;
  // Phones show a three-frame window that slides to stay full at the ends of the strip.
  const r = reach(narrow);
  const lo = narrow ? Math.max(-anchor.before, Math.min(-1, anchor.after - 2)) : -r;
  const hi = narrow ? lo + 2 : r;
  const box = { x: lerp(a.cx, b.cx) - w / 2, y: lerp(a.cy, b.cy) - h / 2, w, h };
  // Eased in over the first frame of travel, so the frame arriving at the active seat settles under the title smoothly.
  if (anchor.plate) box.y += Math.min(1, Math.abs(offset)) * dodge(box, anchor.plate, anchor.width);
  return {
    ...box,
    z: 100 - Math.round(Math.abs(offset) * 10),
    opacity: clamp(1 - Math.max(0, lo - offset, offset - hi), 0, 1),
  };
}

/** Vertical shift that leaves at most COVER of the box's on-stage area under the plate: up if it sits above the plate's middle, down otherwise. */
function dodge(box: Box, plate: Box, width: number) {
  const seen = Math.min(box.x + box.w, width) - Math.max(box.x, 0);
  const under = Math.max(0, Math.min(box.x + box.w, plate.x + plate.w) - Math.max(box.x, plate.x)) / seen;
  if (seen <= 0 || under <= COVER) return 0;
  const keep = (box.h * COVER) / under;
  if (box.y + box.h / 2 < plate.y + plate.h / 2) return Math.min(0, plate.y + keep - box.y - box.h);
  return Math.max(0, plate.y + plate.h - keep - box.y);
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
