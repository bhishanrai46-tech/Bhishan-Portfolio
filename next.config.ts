import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 420, 640, 768, 1024, 1280, 1600],
    imageSizes: [96, 160, 256, 384],
    // Uploaded photos get a new random name every time, so a resized copy never goes stale.
    minimumCacheTTL: 31536000,
  },
  poweredByHeader: false,
};

export default nextConfig;
