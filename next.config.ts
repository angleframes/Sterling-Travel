import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Sample photography is served from Unsplash. Once your own photos live in
    // /public, this entry can be removed. See src/content/media.ts.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
};

export default nextConfig;
