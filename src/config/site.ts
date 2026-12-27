export const siteConfig = {
  name: "James Henderson",
  title: "James Henderson — Full-Stack Software Engineer",
  description:
    "TypeScript backends, clean APIs, and fast web apps — built to stay calm and maintainable.",
  role: "Full-Stack Software Engineer",
  location: "Colombo, Sri Lanka",
  timezoneIana: "Asia/Colombo",
  timezoneDisplay: "UTC+05:30",
  email: "jameshendersondev@gmail.com",
  links: {
    github: "https://github.com/JamesHendersondev",
    linkedin: "https://www.linkedin.com/in/jameshendersondev",
    email: "mailto:jameshendersondev@gmail.com",
    resumePdf: "/James_Henderson_Resume.pdf",
  },
} as const;

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

export const getSiteUrl = (rawUrl?: string): URL | null => {
  const candidate = (rawUrl ?? process.env.NEXT_PUBLIC_SITE_URL)?.trim();
  const isProd = process.env.NODE_ENV === "production";

  if (!candidate) {
    if (isProd) {
      throw new Error("NEXT_PUBLIC_SITE_URL must be configured in production.");
    }
    return null;
  }

  const parsed = new URL(candidate);
  if (isProd && (parsed.protocol !== "https:" || LOOPBACK_HOSTS.has(parsed.hostname))) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be a non-localhost https URL in production.");
  }

  return parsed;
};
