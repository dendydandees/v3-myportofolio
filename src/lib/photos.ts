import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import { photos, type PhotoEntry } from "../data/site";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/photos/*.webp", { eager: true });

export type Photo = PhotoEntry & {
  width: number;
  height: number;
  orientation: "landscape" | "portrait";
  thumb: string;
  medium: string;
  large: string;
};

export const LARGE_MAX_WIDTH = 2000;

export async function loadPhotos(): Promise<Photo[]> {
  return Promise.all(
    photos.map(async (entry) => {
      const mod = files[`../assets/photos/${entry.file}`];
      if (!mod) throw new Error(`Photo file missing for ${entry.id}: ${entry.file}`);
      const src = mod.default;
      const [thumb, medium, large] = await Promise.all([
        getImage({ src, height: 160, format: "webp", quality: 70 }),
        getImage({ src, width: Math.min(src.width, 1000), format: "webp", quality: 80 }),
        getImage({ src, width: Math.min(src.width, LARGE_MAX_WIDTH), format: "webp", quality: 82 }),
      ]);
      return {
        ...entry,
        width: src.width,
        height: src.height,
        orientation: src.width >= src.height ? "landscape" : "portrait",
        thumb: thumb.src,
        medium: medium.src,
        large: large.src,
      };
    }),
  );
}
