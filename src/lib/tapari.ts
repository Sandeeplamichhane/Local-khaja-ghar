/**
 * Geometry for the tapari, the stitched leaf plate khaja is served on.
 * Used for the logo mark and the turning line drawing in the hero.
 */
export function tapariLeaves(count: number, inner: number, outer: number) {
  const half = Math.PI / count;
  const point = (angle: number, radius: number) =>
    `${(100 + Math.cos(angle) * radius).toFixed(2)} ${(100 + Math.sin(angle) * radius).toFixed(2)}`;
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    const mid = (inner + outer) / 2;
    return {
      outline: `M${point(a, inner)} Q${point(a - half * 1.35, mid)} ${point(a, outer)} Q${point(a + half * 1.35, mid)} ${point(a, inner)}Z`,
      vein: `M${point(a, inner)} L${point(a, outer - (outer - inner) * 0.14)}`,
    };
  });
}
