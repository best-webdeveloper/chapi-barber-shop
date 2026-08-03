import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // NOTE: Do NOT use `output: "standalone"` on Vercel. Vercel handles the
  // deployment output itself. The standalone mode triggers NFT (Node File
  // Tracing) which Turbopack doesn't generate correctly, causing:
  //   "ENOENT: no such file or directory, open '.next/next-server.js.nft.json'"
  // Vercel works without it — removing it fixes the build.
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Allow the in-sandbox preview proxy to fetch Next.js internal assets
  // without a "Cross origin request detected" warning.
  allowedDevOrigins: ["*.space-z.ai", "*.z.ai"],
};

export default nextConfig;
