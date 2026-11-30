import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Tree-shake lucide-react agar hanya ikon yang dipakai yang masuk bundle
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
