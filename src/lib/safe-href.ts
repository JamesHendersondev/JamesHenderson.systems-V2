const ALLOWED_PROTOCOLS = new Set(["https:", "http:", "mailto:", "tel:"]);

export const toSafeHref = (rawHref: string): string | null => {
  const trimmed = rawHref.trim();
  if (trimmed === "") {
    return null;
  }

  if (trimmed.startsWith("/")) {
    return trimmed.startsWith("//") ? null : trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    return ALLOWED_PROTOCOLS.has(parsed.protocol) ? trimmed : null;
  } catch {
    return null;
  }
};

export const isExternalHref = (href: string): boolean => {
  try {
    const parsed = new URL(href);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
};
