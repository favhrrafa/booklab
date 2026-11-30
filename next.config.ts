import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Aktifkan Cache Components agar directive 'use cache' bekerja
  // dan halaman dinamis mendapat static shell yang bisa di-prefetch.
  cacheComponents: true,

  experimental: {
    // Tree-shake lucide-react agar hanya ikon yang dipakai yang masuk bundle
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
