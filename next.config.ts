import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export -> generates an `out/` folder to upload to Hostinger.
  output: "export",
  // Hostinger has no Next.js image optimizer, so serve images as-is.
  images: {
    unoptimized: true,
  },
  // Emit /path/index.html so static hosts resolve clean URLs.
  trailingSlash: true,
};

export default nextConfig;
