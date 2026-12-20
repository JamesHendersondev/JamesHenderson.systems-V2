import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  reactCompiler: true,
  experimental: {
    agentFeedback: false,
    agentUpgrade: false,
  },
};

export default nextConfig;
