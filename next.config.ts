import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three", "maath"],
  images: {
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  poweredByHeader: false,
  compress: true,
};


export default nextConfig;