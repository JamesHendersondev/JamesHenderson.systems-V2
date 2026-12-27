import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { z } from "zod";

const REPO_ROOT = path.resolve(import.meta.dirname, "..");
const OUTPUT_PATH = path.join(REPO_ROOT, "src/generated/build-meta.json");
const CHUNKS_DIR = path.join(REPO_ROOT, ".next/static/chunks");

const BuildMetaSchema = z.object({
  gitShortSha: z.string().trim().min(1).max(40),
  builtAt: z.iso.datetime(),
  landingJsBytes: z.number().int().nonnegative().nullable(),
  isStub: z.boolean(),
  stack: z.array(
    z.object({
      name: z.string().min(1),
      version: z.string().min(1),
      license: z.string().min(1),
    }),
  ),
  fonts: z.array(
    z.object({
      name: z.string().min(1),
      license: z.string().min(1),
    }),
  ),
});

const resolveGitShortSha = () => {
  if (process.env.GITHUB_SHA?.trim()) {
    return process.env.GITHUB_SHA.trim().slice(0, 7);
  }
  try {
    return execFileSync("git", ["rev-parse", "--short", "HEAD"], {
      cwd: REPO_ROOT,
      encoding: "utf8",
    }).trim();
  } catch {
    return "unknown";
  }
};

const readInstalledMeta = (pkgName, fallbackVersion, fallbackLicense) => {
  const pkgJsonPath = path.join(REPO_ROOT, "node_modules", pkgName, "package.json");
  if (!existsSync(pkgJsonPath)) {
    return { version: fallbackVersion, license: fallbackLicense };
  }
  const parsed = JSON.parse(readFileSync(pkgJsonPath, "utf8"));
  return {
    version: typeof parsed.version === "string" ? parsed.version : fallbackVersion,
    license: typeof parsed.license === "string" ? parsed.license : fallbackLicense,
  };
};

const sumJsBytes = (dir) => {
  if (!existsSync(dir)) {
    return null;
  }
  let total = 0;
  const stack = [dir];
  while (stack.length > 0) {
    const current = stack.pop();
    if (current === undefined) continue;
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(fullPath);
      } else if (entry.isFile() && entry.name.endsWith(".js")) {
        total += statSync(fullPath).size;
      }
    }
  }
  return total;
};

const nextMeta = readInstalledMeta("next", "16.x", "MIT");
const reactMeta = readInstalledMeta("react", "19.x", "MIT");
const tailwindMeta = readInstalledMeta("tailwindcss", "4.x", "MIT");
const drizzleMeta = readInstalledMeta("drizzle-orm", "0.45.x", "Apache-2.0");
const zodMeta = readInstalledMeta("zod", "4.x", "MIT");

const landingJsBytes = sumJsBytes(CHUNKS_DIR);

const payload = BuildMetaSchema.parse({
  gitShortSha: resolveGitShortSha(),
  builtAt: new Date().toISOString(),
  landingJsBytes,
  isStub: landingJsBytes === null,
  stack: [
    { name: "Next.js", ...nextMeta },
    { name: "React", ...reactMeta },
    { name: "Tailwind CSS", ...tailwindMeta },
    { name: "Drizzle ORM", ...drizzleMeta },
    { name: "Zod", ...zodMeta },
  ],
  fonts: [
    { name: "Inter Variable", license: "OFL-1.1" },
    { name: "JetBrains Mono Variable", license: "OFL-1.1" },
    { name: "Newsreader Variable", license: "OFL-1.1" },
  ],
});

mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
process.stdout.write(
  `Generated provenance: sha=${payload.gitShortSha}, clientJsBytes=${String(payload.landingJsBytes)}\n`,
);
