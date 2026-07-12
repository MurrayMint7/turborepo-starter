import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@starter/admin-composition",
    "@starter/auth",
    "@starter/billing",
    "@starter/chat-service",
    "@starter/conversations-feature",
    "@starter/db",
    "@starter/env-schema",
    "@starter/query-client",
    "@starter/trpc",
    "@starter/ui",
    "@starter/validators",
  ],
};

export default nextConfig;
