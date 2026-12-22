"use client";

/**
 * Unsplash resizes and compresses its own photos, so each phone downloads only
 * the size it needs. Photos in /public are served exactly as they are saved.
 */
export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (!src.startsWith("https://images.unsplash.com/")) return src;
  const url = new URL(src);
  url.searchParams.set("auto", "format");
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 72));
  // Zoomed-in photos (see chilliMomo in data/photos.ts) need a fixed shape.
  if (url.searchParams.has("fp-z")) {
    url.searchParams.set("h", String(Math.round(width * 0.75)));
  }
  return url.toString();
}
