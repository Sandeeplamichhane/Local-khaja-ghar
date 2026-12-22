import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { tapariLeaves } from "@/lib/tapari";

export const alt = "Local Khaja Ghar, Zero, Pokhara";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const font = await readFile(
    join(process.cwd(), "src/app/fonts/young-serif-latin-400-normal.woff"),
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
          background: "#17392a",
          color: "#f5ecd9",
          fontFamily: "Young Serif",
        }}
      >
        <svg
          viewBox="0 0 200 200"
          width="640"
          height="640"
          style={{ position: "absolute", right: -130, top: -190 }}
        >
          {tapariLeaves(18, 40, 97).map((leaf) => (
            <path key={leaf.outline} d={leaf.outline} fill="none" stroke="#f0a35e" strokeWidth="0.7" />
          ))}
        </svg>
        <div style={{ fontSize: 118, lineHeight: 1 }}>Local</div>
        <div style={{ fontSize: 118, lineHeight: 1.05 }}>Khaja Ghar</div>
        <div style={{ fontSize: 40, marginTop: 28, color: "#f0a35e" }}>Zero, Pokhara</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Young Serif", data: font, weight: 400 }] },
  );
}
