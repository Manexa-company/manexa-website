import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static site: `npm run build` writes plain HTML/CSS/JS to `out/` (any static host, FTP included).
  output: "export",
  trailingSlash: true, // /logiciels/ -> out/logiciels/index.html (works on every host)
  images: { unoptimized: true }, // no image server in a static export: images are pre-optimised (see README)
  experimental: { globalNotFound: true }, // one bilingual 404 for the two root layouts (fr, ar)
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
