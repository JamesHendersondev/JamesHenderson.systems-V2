const targetOrigin = (process.argv[2] ?? "").trim().replace(/\/+$/, "");

if (!targetOrigin.startsWith("https://") && !targetOrigin.startsWith("http://")) {
  process.stderr.write("Usage: node scripts/smoke-staging.mjs <https://staging-origin>\n");
  process.exit(1);
}

const assertOk = (condition, label) => {
  if (!condition) {
    throw new Error(`Smoke check failed: ${label}`);
  }
  process.stdout.write(`  PASS: ${label}\n`);
};

const run = async () => {
  process.stdout.write(`Running staging smoke checks against ${targetOrigin}\n`);

  const home1 = await fetch(`${targetOrigin}/`, {
    signal: AbortSignal.timeout(10_000),
  });
  assertOk(home1.status === 200, "GET / returns 200");

  const csp1 = home1.headers.get("content-security-policy") ?? "";
  assertOk(csp1.includes("nonce-"), "Content-Security-Policy includes nonce");
  assertOk(
    home1.headers.get("x-content-type-options") === "nosniff",
    "X-Content-Type-Options: nosniff",
  );
  assertOk(home1.headers.get("strict-transport-security") !== null, "HSTS header present");

  const home2 = await fetch(`${targetOrigin}/`, {
    signal: AbortSignal.timeout(10_000),
  });
  const csp2 = home2.headers.get("content-security-policy") ?? "";
  assertOk(csp1 !== csp2, "CSP nonce rotates per request");

  const health = await fetch(`${targetOrigin}/api/health`, {
    signal: AbortSignal.timeout(10_000),
  });
  assertOk(health.status === 200, "GET /api/health returns 200 READY");

  const og = await fetch(`${targetOrigin}/opengraph-image.png`, {
    signal: AbortSignal.timeout(10_000),
  });
  const ogContentType = og.headers.get("content-type") ?? "";
  assertOk(
    og.status === 200 && ogContentType.includes("image/png"),
    `GET /opengraph-image.png returns 200 image/png (got HTTP ${og.status}, content-type: "${ogContentType}")`,
  );

  const sitemap = await fetch(`${targetOrigin}/sitemap.xml`, {
    signal: AbortSignal.timeout(10_000),
  });
  const sitemapXml = await sitemap.text();
  assertOk(
    sitemap.status === 200 && !sitemapXml.includes("localhost:3000"),
    "GET /sitemap.xml clean",
  );

  const robots = await fetch(`${targetOrigin}/robots.txt`, {
    signal: AbortSignal.timeout(10_000),
  });
  assertOk(robots.status === 200, "GET /robots.txt returns 200");

  const unauthLeads = await fetch(`${targetOrigin}/api/admin/leads`, {
    signal: AbortSignal.timeout(10_000),
  });
  assertOk(unauthLeads.status === 401, "Unauthenticated GET /api/admin/leads returns 401");

  process.stdout.write("All staging smoke checks passed.\n");
};

void run().catch((error) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
});
