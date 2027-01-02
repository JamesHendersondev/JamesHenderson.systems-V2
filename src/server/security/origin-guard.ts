import { getSiteUrl } from "@/config/site";
import { AppError } from "@/server/errors";

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

const parseOriginSafe = (raw: string): string | null => {
  try {
    const parsed = new URL(raw);
    return parsed.origin === "null" ? null : parsed.origin;
  } catch {
    return null;
  }
};

const isLoopbackOrigin = (origin: string): boolean => {
  try {
    return LOOPBACK_HOSTS.has(new URL(origin).hostname);
  } catch {
    return false;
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
  const requestUrlOrigin = parseOriginSafe(request.url);
  const isDeployedEnv = Boolean(process.env.DEPLOYMENT_ENV?.trim());

  if (
    explicitAllowedOrigin === undefined &&
    !isDeployedEnv &&
    requestOrigin !== null &&
    requestUrlOrigin !== null &&
    requestOrigin === requestUrlOrigin &&
    isLoopbackOrigin(requestUrlOrigin)
  ) {
    return;
  }

  const configuredOrigin =
    explicitAllowedOrigin !== undefined
      ? parseOriginSafe(explicitAllowedOrigin)
      : (getSiteUrl()?.origin ?? requestUrlOrigin);

  if (requestOrigin === null || configuredOrigin === null || requestOrigin !== configuredOrigin) {
    throw new AppError("Origin header mismatch", {
      status: 403,
      code: "CSRF_ORIGIN_REJECTED",
      publicDetail: "Cross-origin request rejected.",
    });
  }
};
