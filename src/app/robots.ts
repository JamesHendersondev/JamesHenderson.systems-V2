import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/config/site";

const robots = (): MetadataRoute.Robots => {
  const deploymentEnv = process.env.DEPLOYMENT_ENV?.trim().toLowerCase();
  const isNonProdEnv = deploymentEnv === "preview" || deploymentEnv === "staging";
  const siteUrl = getSiteUrl();

  if (isNonProdEnv) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin", "/admin/", "/de/admin", "/de/admin/"],
      },
      {
        userAgent: [
          "OAI-SearchBot",
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Perplexity-User",
          "ClaudeBot",
          "Claude-User",
          "Claude-SearchBot",
          "Google-Extended",
          "Applebot-Extended",
        ],
        allow: "/",
        disallow: ["/api/", "/admin", "/admin/", "/de/admin", "/de/admin/"],
      },
    ],
    ...(siteUrl !== null ? { sitemap: `${siteUrl.origin}/sitemap.xml` } : {}),
  };
};

export default robots;
