import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js 16 usa Turbopack por padrão.
  // Turbopack já resolve automaticamente os módulos Node.js (fs, net, etc.)
  // que o PouchDB precisa no browser — não é necessário fallback manual.
  turbopack: {},
};

export default nextConfig;
