import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static site for GitHub Pages. The deploy workflow sets the base path
  // ("/Sterling-Travel", or nothing once a custom domain is connected).
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  trailingSlash: true,
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts" },
};

export default nextConfig;
