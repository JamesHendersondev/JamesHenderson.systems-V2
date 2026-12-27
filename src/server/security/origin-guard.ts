import { getSiteUrl } from "@/config/site";
import { AppError } from "@/server/errors";

const parseOriginSafe = (raw: string): string | null => {
  try {
    const parsed = new URL(raw);
    return parsed.origin === "null" ? null : parsed.origin;
  } catch {
    return null;
  }
};

export const verifySameOrigin = (request: Request, explicitAllowedOrigin?: string): void => {
  const originHeader = request.headers.get("origin")?.trim();
  if (!originHeader) {
    throw new AppError("Missing Origin header", {
      status: 403,
      code: "CSRF_ORIGIN_REJECTED",
      publicDetail: "Cross-origin request rejected.",
    });
  }

  const requestOrigin = parseOriginSafe(originHeader);
  const configuredOrigin =
    explicitAllowedOrigin !== undefined
      ? parseOriginSafe(explicitAllowedOrigin)
      : (getSiteUrl()?.origin ?? parseOriginSafe(request.url));

  if (requestOrigin === null || configuredOrigin === null || requestOrigin !== configuredOrigin) {
    throw new AppError("Origin header mismatch", {
      status: 403,
      code: "CSRF_ORIGIN_REJECTED",
      publicDetail: "Cross-origin request rejected.",
    });
  }
};
