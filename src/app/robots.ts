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
    ],
    ...(siteUrl !== null ? { sitemap: `${siteUrl.origin}/sitemap.xml` } : {}),
  };
};

export default robots;
