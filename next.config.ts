import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
  experimental: {
    // Photos are made smaller on the phone before they are sent.
    serverActions: { bodySizeLimit: "4mb" },
  },
  async redirects() {
    return [{ source: "/menu", destination: "/", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
