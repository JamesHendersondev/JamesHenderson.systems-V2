import os from "node:os";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

if (process.env.NODE_ENV === "development") {
  initOpenNextCloudflareForDev();
}

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const lanIPv4s = (): string[] => {
  const ips: string[] = [];
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] ?? []) {
      if (net.family === "IPv4" && !net.internal && !net.address.startsWith("169.254.")) {
        ips.push(net.address);
      }
    }
  }
  return ips;
};

const STATIC_SECURITY_HEADERS = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  agentRules: false,
  images: {
    unoptimized: true,
  },
  experimental: {
    useTypeScriptCli: true,
    turbopackRustReactCompiler: true,
    agentFeedback: false,
    agentUpgrade: false,
    optimizePackageImports: ["lucide-react", "motion"],
  },
  allowedDevOrigins: process.env.NODE_ENV !== "production" ? lanIPv4s() : [],
  redirects: async () => [
    {
      source: "/work/james-systems-v2",
      destination: "/work/james-systems",
      permanent: true,
    },
    {
      source: "/de/work/james-systems-v2",
      destination: "/de/work/james-systems",
      permanent: true,
    },
  ],
  headers: async () => [
    {
      source: "/(.*)",
      headers: STATIC_SECURITY_HEADERS,
    },
  ],
};

export default withNextIntl(nextConfig);
