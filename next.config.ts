import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // AVIF first, WebP fallback. Qualities are an allowlist (required since Next 16):
    // 55 for scrimmed backgrounds, 70 for photos (the default request, 75, maps here), 82 for the hero.
    formats: ["image/avif", "image/webp"],
    qualities: [55, 70, 82],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
