import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@starter/auth",
    "@starter/billing",
    "@starter/env",
    "@starter/features",
    "@starter/ui",
  ],
};

export default nextConfig;
