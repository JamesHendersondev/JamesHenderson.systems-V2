import { execFileSync } from "node:child_process";

const DEFAULT_PROD_URL = "https://web-2.jameshenderson.workers.dev";
const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);
const PROPAGATION_WAIT_MS = 15_000;

const resolveProdUrl = (rawUrl) => {
  const candidate = (rawUrl || DEFAULT_PROD_URL).trim().replace(/\/+$/, "");
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error(`Invalid PROD_URL: ${candidate}`);
  }
  if (parsed.protocol !== "https:" || LOOPBACK_HOSTS.has(parsed.hostname)) {
    throw new Error(`PROD_URL must be a non-localhost https URL: ${candidate}`);
  }
  return parsed.origin;
};

const withHeapLimit = (existingOptions) => {
  const current = (existingOptions ?? "").trim();
  if (current.includes("--max-old-space-size")) {
    return current;
  }
  return current === "" ? "--max-old-space-size=2048" : `${current} --max-old-space-size=2048`;
};

const runPnpm = (args, extraEnv = {}) => {
  execFileSync("pnpm", args, {
    stdio: "inherit",
    env: { ...process.env, ...extraEnv },
  });
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const run = async () => {
  const prodUrl = resolveProdUrl(process.argv[2] ?? process.env.PROD_URL ?? DEFAULT_PROD_URL);
  const buildEnv = {
    NEXT_PUBLIC_SITE_URL: prodUrl,
    NODE_OPTIONS: withHeapLimit(process.env.NODE_OPTIONS),
  };

  process.stdout.write(`\n[1/7] Building Next.js production app (${prodUrl})...\n`);
  runPnpm(["build"], buildEnv);

  process.stdout.write("\n[2/7] Generating build provenance...\n");
  runPnpm(["provenance"]);

  process.stdout.write("\n[3/7] Bundling OpenNext Cloudflare Worker...\n");
  runPnpm(["exec", "opennextjs-cloudflare", "build"], buildEnv);

  process.stdout.write("\n[4/7] Deploying Worker web-2 to Cloudflare...\n");
  runPnpm(["exec", "opennextjs-cloudflare", "deploy"]);

  process.stdout.write(`\n[5/7] Waiting ${PROPAGATION_WAIT_MS / 1000}s for edge propagation...\n`);
  await sleep(PROPAGATION_WAIT_MS);

  process.stdout.write("\n[6/7] Running Playwright E2E and WCAG 2.2 AA suite...\n");
  runPnpm(["test:e2e"], {
    PLAYWRIGHT_TEST_BASE_URL: prodUrl,
    NEXT_PUBLIC_SITE_URL: prodUrl,
  });

  process.stdout.write("\n[7/7] Running live smoke checks...\n");
  runPnpm(["smoke:staging", prodUrl]);

  process.stdout.write(`\nDeploy and live verification complete: ${prodUrl}\n`);
};

void run().catch((error) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
});
