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
  const origin = siteUrl?.origin ?? "https://jameshendersondev.com";
  const enUrl = `${origin}${buildLocalizedPath("en", routePath)}`;
  const deUrl = `${origin}${buildLocalizedPath("de", routePath)}`;

  return {
    canonical: locale === "de" ? deUrl : enUrl,
    languages: {
      en: enUrl,
      de: deUrl,
      "x-default": enUrl,
    },
    types: {
      "application/rss+xml": `${origin}/feed.xml`,
    },
  };
};

export const buildPageOpenGraph = (
  locale: AppLocale,
  routePath: string,
  title: string,
  description: string,
  type: "website" | "article" = "website",
  articleMeta?: {
    readonly publishedTime?: string;
    readonly modifiedTime?: string;
  },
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
    ...(type === "article" && articleMeta !== undefined ? articleMeta : {}),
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
        alt: locale === "de" ? `${siteConfig.name} — Full-Stack-Webentwickler` : siteConfig.title,
      },
    ],
  };
};

export const serializeJsonLd = (data: unknown): string =>
  JSON.stringify(data).replace(/</g, "\\u003c");

export interface JsonLdPerson {
  readonly "@type": "Person";
  readonly "@id": string;
  readonly name: string;
  readonly jobTitle: string;
  readonly description: string;
  readonly url: string;
  readonly image: string;
  readonly knowsLanguage: readonly string[];
  readonly sameAs: readonly string[];
  readonly homeLocation: {
    readonly "@type": "Place";
    readonly name: string;
  };
  readonly knowsAbout: readonly string[];
}

export interface JsonLdWebSite {
  readonly "@type": "WebSite";
  readonly "@id": string;
  readonly url: string;
  readonly name: string;
  readonly description: string;
  readonly inLanguage: readonly string[];
  readonly publisher: {
    readonly "@id": string;
  };
}

export interface JsonLdPersonWebsiteGraph {
  readonly "@context": "https://schema.org";
  readonly "@graph": readonly [JsonLdPerson, JsonLdWebSite];
}

export const buildPersonWebsiteJsonLd = (origin: string): JsonLdPersonWebsiteGraph => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${origin}/#person`,
      name: siteConfig.name,
      jobTitle: siteConfig.role,
      description: siteConfig.description,
      url: origin,
      image: `${origin}/images/james.webp`,
      knowsLanguage: ["en", "de"],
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
        "API Design",
        "Authentication",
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

export interface JsonLdBreadcrumbItem {
  readonly name: string;
  readonly item: string;
}

export interface JsonLdBreadcrumbList {
  readonly "@context": "https://schema.org";
  readonly "@type": "BreadcrumbList";
  readonly itemListElement: readonly {
    readonly "@type": "ListItem";
    readonly position: number;
    readonly name: string;
    readonly item: string;
  }[];
}

export const buildBreadcrumbJsonLd = (
  items: readonly JsonLdBreadcrumbItem[],
): JsonLdBreadcrumbList => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((crumb, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: crumb.name,
    item: crumb.item,
  })),
});

export interface JsonLdCreativeWork {
  readonly "@context": "https://schema.org";
  readonly "@type": "SoftwareSourceCode";
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly codeRepository: string;
  readonly dateCreated?: string;
  readonly author: {
    readonly "@id": string;
  };
}

export const buildCreativeWorkJsonLd = (params: {
  readonly origin: string;
  readonly url: string;
  readonly title: string;
  readonly summary: string;
  readonly repoUrl: string;
  readonly year?: string;
}): JsonLdCreativeWork => ({
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: params.title,
  description: params.summary,
  url: params.url,
  codeRepository: params.repoUrl,
  ...(params.year !== undefined ? { dateCreated: `${params.year}-01-01` } : {}),
  author: {
    "@id": `${params.origin}/#person`,
  },
});

export interface JsonLdTechArticle {
  readonly "@context": "https://schema.org";
  readonly "@type": "TechArticle";
  readonly headline: string;
  readonly description: string;
  readonly url: string;
  readonly datePublished: string;
  readonly dateModified?: string;
  readonly inLanguage: AppLocale;
  readonly author: {
    readonly "@id": string;
  };
}

export const buildTechArticleJsonLd = (params: {
  readonly origin: string;
  readonly url: string;
  readonly title: string;
  readonly summary: string;
  readonly publishedAt: string;
  readonly updatedAt?: string;
  readonly locale: AppLocale;
}): JsonLdTechArticle => ({
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: params.title,
  description: params.summary,
  url: params.url,
  datePublished: params.publishedAt,
  ...(params.updatedAt !== undefined ? { dateModified: params.updatedAt } : {}),
  inLanguage: params.locale,
  author: {
    "@id": `${params.origin}/#person`,
  },
});
