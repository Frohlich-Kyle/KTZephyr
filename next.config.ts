import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Pin the project root: there is a stray package-lock.json in the home
  // directory that Turbopack would otherwise try to treat as the root.
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
