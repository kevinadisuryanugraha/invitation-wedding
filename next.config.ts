import type { NextConfig } from "next";
import path from "node:path";

// Static export murni (addendum §1.2): tanpa server function, tanpa attack
// surface backend — distribusi penuh via CDN. Fitur Galeri Selfie Tamu
// dilepas 2026-12-11 (keputusan pemilik, antisipasi spam), sehingga tidak
// ada lagi API route yang membutuhkan runtime server.
const nextConfig: NextConfig = {
  output: "export",
  outputFileTracingRoot: path.resolve(__dirname),
  images: {
    unoptimized: true,
  },
  trailingSlash: false,
};

export default nextConfig;
