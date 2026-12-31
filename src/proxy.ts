import { type NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

const handleI18nRouting = createMiddleware(routing);

const createNonce = (): string => {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);

  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary);
};

const buildCspHeader = (nonce: string): string => {
  const isProd = process.env.NODE_ENV === "production";

  const scriptSrc = isProd
    ? `'self' 'nonce-${nonce}' 'strict-dynamic'`
    : `'self' 'nonce-${nonce}' 'strict-dynamic' 'unsafe-eval'`;

  const directives = [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ];

  if (isProd) {
    directives.push("frame-ancestors 'none'");
    directives.push("upgrade-insecure-requests");
  }

  return directives.join("; ");
};

const applySecurityHeaders = (headers: Headers, csp: string): void => {
  headers.set("Content-Security-Policy", csp);
  headers.set("Cache-Control", "private, no-store, max-age=0, must-revalidate");

  if (process.env.NODE_ENV === "production") {
    headers.set("X-Frame-Options", "DENY");
  }

  const deploymentEnv = process.env.DEPLOYMENT_ENV?.trim().toLowerCase();

  if (deploymentEnv === "preview" || deploymentEnv === "staging") {
    headers.set("X-Robots-Tag", "noindex, nofollow");
  }
};

export const proxy = (request: NextRequest): NextResponse => {
  const nonce = createNonce();
  const csp = buildCspHeader(nonce);
  const intlResponse = handleI18nRouting(request);

  if (intlResponse.headers.has("location")) {
    applySecurityHeaders(intlResponse.headers, csp);
    return intlResponse;
  }

  const requestHeaders = new Headers(request.headers);

  for (const [key, value] of intlResponse.headers.entries()) {
    const lower = key.toLowerCase();
    if (lower.startsWith("x-middleware-request-")) {
      requestHeaders.set(lower.slice("x-middleware-request-".length), value);
    }
  }

  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const rewriteTarget = intlResponse.headers.get("x-middleware-rewrite");

  const response =
    rewriteTarget !== null
      ? NextResponse.rewrite(rewriteTarget, {
          request: { headers: requestHeaders },
        })
      : NextResponse.next({
          request: { headers: requestHeaders },
        });

  for (const [key, value] of intlResponse.headers.entries()) {
    const lower = key.toLowerCase();

    if (
      lower === "set-cookie" ||
      lower === "x-middleware-rewrite" ||
      lower === "x-middleware-next" ||
      lower === "x-middleware-override-headers" ||
      lower.startsWith("x-middleware-request-")
    ) {
      continue;
    }

    response.headers.set(key, value);
  }

  for (const cookie of intlResponse.headers.getSetCookie()) {
    response.headers.append("set-cookie", cookie);
  }

  applySecurityHeaders(response.headers, csp);

  return response;
};

export const config = {
  matcher: ["/((?!api|_next|_vercel|opengraph-image|.*\\..*).*)"],
};
