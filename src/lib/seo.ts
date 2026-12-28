import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/config/site";
import type { AppLocale } from "@/i18n/routing";

const normalizeRoutePath = (routePath: string): string => {
  if (routePath === "/" || routePath === "") {
    return "";
  }
  return routePath.startsWith("/") ? routePath : `/${routePath}`;
};

export const buildLocalizedPath = (locale: AppLocale, routePath: string): string => {
  const normalized = normalizeRoutePath(routePath);
  if (locale === "de") {
    return normalized === "" ? "/de" : `/de${normalized}`;
  }
  return normalized === "" ? "/" : normalized;
};

export const buildAlternates = (locale: AppLocale, routePath: string): Metadata["alternates"] => {
  const siteUrl = getSiteUrl();
  const origin = siteUrl?.origin ?? "";
  const enUrl = `${origin}${buildLocalizedPath("en", routePath)}`;
  const deUrl = `${origin}${buildLocalizedPath("de", routePath)}`;

  return {
    canonical: locale === "de" ? deUrl : enUrl,
    languages: {
      en: enUrl,
      de: deUrl,
      "x-default": enUrl,
    },
  };
};

export const buildPageOpenGraph = (
  locale: AppLocale,
  routePath: string,
  title: string,
  description: string,
  type: "website" | "article" = "website",
): Metadata["openGraph"] => {
  const siteUrl = getSiteUrl();
  const localizedPath = buildLocalizedPath(locale, routePath);
  const url = siteUrl !== null ? `${siteUrl.origin}${localizedPath}` : localizedPath;
  const imageUrl =
    siteUrl !== null ? `${siteUrl.origin}/opengraph-image.png` : "/opengraph-image.png";

  return {
    title,
    description,
    url,
    siteName: siteConfig.name,
    locale: locale === "de" ? "de_DE" : "en_US",
    type,
    images: [{ url: imageUrl, width: 1200, height: 630, alt: siteConfig.title }],
  };
};

export const buildPageTwitter = (
  locale: AppLocale,
  title: string,
  description: string,
): Metadata["twitter"] => {
  const siteUrl = getSiteUrl();
  const imageUrl =
    siteUrl !== null ? `${siteUrl.origin}/opengraph-image.png` : "/opengraph-image.png";

  return {
    card: "summary_large_image",
    title,
    description,
    images: [
      {
        url: imageUrl,
        alt:
          locale === "de" ? `${siteConfig.name} — Full-Stack-Softwareentwickler` : siteConfig.title,
      },
    ],
  };
};

export const serializeJsonLd = (data: unknown): string =>
  JSON.stringify(data).replace(/</g, "\\u003c");

export const buildPersonWebsiteJsonLd = (origin: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${origin}/#person`,
      name: siteConfig.name,
      jobTitle: siteConfig.role,
      description:
        "Full-Stack TypeScript Engineer focused on reliable web applications, backend services, and data-intensive systems.",
      url: origin,
      sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
      homeLocation: {
        "@type": "Place",
        name: siteConfig.location,
      },
      knowsAbout: [
        "TypeScript",
        "Next.js",
        "React",
        "Node.js",
        "PostgreSQL",
        "Drizzle ORM",
        "Redis",
        "Cloudflare Workers",
        "Web Security",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${origin}/#website`,
      url: origin,
      name: siteConfig.title,
      description: siteConfig.description,
      inLanguage: ["en", "de"],
      publisher: { "@id": `${origin}/#person` },
    },
  ],
});

export const buildCreativeWorkJsonLd = (params: {
  readonly origin: string;
  readonly url: string;
  readonly title: string;
  readonly summary: string;
  readonly year: string;
  readonly repoUrl: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: params.title,
  description: params.summary,
  url: params.url,
  codeRepository: params.repoUrl,
  datePublished: `${params.year}-01-01`,
  author: {
    "@type": "Person",
    name: siteConfig.name,
    url: params.origin,
  },
});

export const buildTechArticleJsonLd = (params: {
  readonly origin: string;
  readonly url: string;
  readonly title: string;
  readonly summary: string;
  readonly publishedAt: string;
  readonly locale: AppLocale;
}) => ({
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: params.title,
  description: params.summary,
  url: params.url,
  datePublished: params.publishedAt,
  inLanguage: params.locale,
  author: {
    "@type": "Person",
    name: siteConfig.name,
    url: params.origin,
  },
});
