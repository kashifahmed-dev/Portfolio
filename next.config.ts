import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  allowedDevOrigins: ["192.168.31.116"],
  images: {
    unoptimized: false,
  },
};

export default nextConfig;
