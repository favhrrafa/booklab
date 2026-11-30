import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components: aktifkan directive 'use cache' dan static shell
  cacheComponents: true,
  // Partial Prefetching: prefetch hanya App Shell (layout statis),
  // konten dinamis di-stream setelah navigasi dari balik Suspense boundary.
  // Bersama loading.tsx, ini membuat navigasi antar halaman terasa instan.
  partialPrefetching: true,

  experimental: {
    // Tree-shake lucide-react agar hanya ikon yang dipakai yang masuk bundle
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
