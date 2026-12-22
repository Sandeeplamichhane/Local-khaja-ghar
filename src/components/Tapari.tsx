import { tapariLeaves } from "@/lib/tapari";

const outerLeaves = tapariLeaves(18, 56, 97);
const innerLeaves = tapariLeaves(12, 14, 58);
const markLeaves = tapariLeaves(8, 26, 98);

/** Line drawing of a stitched leaf plate. */
export function Tapari({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.45" aria-hidden className={className}>
      {[...outerLeaves, ...innerLeaves].map((leaf) => (
        <g key={leaf.outline}>
          <path d={leaf.outline} />
          <path d={leaf.vein} />
        </g>
      ))}
      <circle cx="100" cy="100" r="66" strokeDasharray="3 2.4" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="32" strokeDasharray="3 2.4" strokeWidth="0.8" />
    </svg>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="currentColor" aria-hidden className={className}>
      {markLeaves.map((leaf) => (
        <path key={leaf.outline} d={leaf.outline} />
      ))}
      <circle cx="100" cy="100" r="15" />
    </svg>
  );
}
