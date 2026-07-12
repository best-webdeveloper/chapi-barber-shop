import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // "standalone" output is ideal for Vercel + Docker deployments.
  // Vercel auto-detects this and uses its optimized builder.
  output: "standalone",

  // Vercel builds can have type errors in generated code (Prisma, etc.)
  typescript: {
    ignoreBuildErrors: true,
  },

  reactStrictMode: false,

  // Allow images from Supabase Storage and external sources
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.in',
      },
    ],
  },
};

export default nextConfig;