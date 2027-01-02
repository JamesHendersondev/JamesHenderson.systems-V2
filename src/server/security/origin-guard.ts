import { getSiteUrl } from "@/config/site";
import { AppError } from "@/server/errors";
import { logger } from "@/server/logger";

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

const parseOriginSafe = (raw: string): string | null => {
  try {
    const parsed = new URL(raw);
    return parsed.origin === "null" ? null : parsed.origin;
  } catch {
    return null;
  }
};

const isLocalOrLanHost = (hostname: string): boolean => {
  if (LOOPBACK_HOSTS.has(hostname)) {
    return true;
  }
  if (/^192\.168\.\d{1,3}\.\d{1,3}$/.test(hostname)) {
    return true;
  }
  if (/^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname)) {
    return true;
  }
  const match172 = /^172\.(\d{1,3})\.\d{1,3}\.\d{1,3}$/.exec(hostname);
  if (match172?.[1] !== undefined) {
    const secondOctet = Number(match172[1]);
    return secondOctet >= 16 && secondOctet <= 31;
  }
  return false;
};

const isLocalSameOrigin = (request: Request, requestOrigin: string): boolean => {
  try {
    const parsedOrigin = new URL(requestOrigin);
    if (parsedOrigin.protocol !== "http:" || !isLocalOrLanHost(parsedOrigin.hostname)) {
      return false;
    }
    const hostHeader = request.headers.get("host")?.trim();
    const fromHost = hostHeader ? parseOriginSafe(`http://${hostHeader}`) : null;
    const fromUrl = parseOriginSafe(request.url);
    return requestOrigin === fromHost || requestOrigin === fromUrl;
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
  const deploymentEnv = process.env.DEPLOYMENT_ENV?.trim().toLowerCase();
  const isDeployedProd = deploymentEnv === "production";

  if (
    explicitAllowedOrigin === undefined &&
    !isDeployedProd &&
    requestOrigin !== null &&
    isLocalSameOrigin(request, requestOrigin)
  ) {
    return;
  }

  const configuredOrigin =
    explicitAllowedOrigin !== undefined
      ? parseOriginSafe(explicitAllowedOrigin)
      : (getSiteUrl()?.origin ?? parseOriginSafe(request.url));

  if (requestOrigin === null || configuredOrigin === null || requestOrigin !== configuredOrigin) {
    logger.warn(
      {
        requestOrigin,
        configuredOrigin,
        host: request.headers.get("host"),
        deploymentEnv: deploymentEnv ?? "unset",
      },
      "Rejected cross-origin request",
    );
    throw new AppError("Origin header mismatch", {
      status: 403,
      code: "CSRF_ORIGIN_REJECTED",
      publicDetail: "Cross-origin request rejected.",
    });
  }
};
