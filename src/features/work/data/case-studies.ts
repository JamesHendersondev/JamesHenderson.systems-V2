import type { SupportedCodeLang } from "@/components/ui/code-block";
import { type FeaturedProject, featuredProjects } from "@/config/projects";
import type { CaseStudySlug } from "@/server/contracts";

export type StudyI18nKey =
  | "axiomAuth"
  | "sonderixCore"
  | "aiCommit"
  | "jamesSystems"
  | "jamesSystemsV2";

export type SchematicKind =
  | "auth-gate"
  | "outbox-relay"
  | "commit-pipeline"
  | "monorepo-topology"
  | "unified-worker";

export interface CaseStudyEntry {
  readonly project: FeaturedProject;
  readonly i18nKey: StudyI18nKey;
  readonly year: string;
  readonly schematic: SchematicKind;
  readonly codeSnippet: {
    readonly filename: string;
    readonly lang: SupportedCodeLang;
    readonly code: string;
  };
}

const requireProject = (slug: CaseStudySlug): FeaturedProject => {
  const found = featuredProjects.find((project) => project.slug === slug);
  if (found === undefined) {
    throw new Error(`Missing featured project config for slug: ${slug}`);
  }
  return found;
};

export const CASE_STUDIES: readonly CaseStudyEntry[] = [
  {
    project: requireProject("axiom-auth"),
    i18nKey: "axiomAuth",
    year: "2026",
    schematic: "auth-gate",
    codeSnippet: {
      filename: "refresh-rotate.ts",
      lang: "typescript",
      code: `const GET_AND_DEL_LUA = \`
  local val = redis.call("GET", KEYS[1])
  if val then
    redis.call("DEL", KEYS[1])
  end
  return val
\`;

const consumeRefreshToken = async (redis: RedisClient, tokenKey: string) => {
  const record = await redis.eval(GET_AND_DEL_LUA, [tokenKey]);
  if (!record) return null; // Replay or expired token fails closed
  return record;
};`,
    },
  },
  {
    project: requireProject("sonderix-core"),
    i18nKey: "sonderixCore",
    year: "2026",
    schematic: "outbox-relay",
    codeSnippet: {
      filename: "update-with-outbox.ts",
      lang: "typescript",
      code: `await prisma.$transaction(async (tx) => {
  const updated = await tx.user.update({
    where: { id: userId },
    data: patch,
  });

  await tx.cacheInvalidationEvent.create({
    data: {
      key: \`user:\${updated.id}\`,
      status: "PENDING",
    },
  });
});
// Relay executes Redis DEL strictly after commit (at-least-once; DEL is idempotent on retry).`,
    },
  },
  {
    project: requireProject("ai-commit"),
    i18nKey: "aiCommit",
    year: "2026",
    schematic: "commit-pipeline",
    codeSnippet: {
      filename: "safe-commit.ts",
      lang: "typescript",
      code: `const beforeTree = await runGit(["write-tree"]);
const message = await generateCommitMessage(redactSecrets(stagedDiff));
const afterTree = await runGit(["write-tree"]);

if (beforeTree !== afterTree) {
  throw new Error("Staged index changed during inference; aborting commit.");
}

await runGit(["commit", "-F", "-"], { stdin: message });`,
    },
  },
  {
    project: requireProject("james-systems"),
    i18nKey: "jamesSystems",
    year: "2026",
    schematic: "monorepo-topology",
    codeSnippet: {
      filename: "paseto.ts",
      lang: "typescript",
      code: `const publicKeyHex = c.env?.ED25519_PUBLIC_KEY ?? process.env.ED25519_PUBLIC_KEY;

if (!publicKeyHex) {
  return c.json(
    toProblemDetails(
      new AppError(500, "INTERNAL_SERVER_ERROR", "Authentication service key is not configured."),
      c.req.path,
    ),
    500,
  );
}

const rawToken = authHeader.slice(7);
const { payloadBytes, signatureBytes, paeBytes } = parseTokenParts(rawToken);
await verifyEd25519(publicKeyHex, signatureBytes, paeBytes);

const payload = JSON.parse(new TextDecoder().decode(payloadBytes)) as PasetoPayload;
validateExpiration(payload.exp);
c.set("auth", payload);
await next();`,
    },
  },
  {
    project: requireProject("james-systems-v2"),
    i18nKey: "jamesSystemsV2",
    year: "2026",
    schematic: "unified-worker",
    codeSnippet: {
      filename: "session.ts",
      lang: "typescript",
      code: `export const resolveAuthSecrets = (overrides?: Partial<AuthSecrets>): AuthSecrets => {
  const env = getServerEnv();
  const passkey = (overrides?.passkey ?? env?.ADMIN_PASSKEY)?.trim();
  const sessionSecret = (overrides?.sessionSecret ?? env?.ADMIN_SESSION_SECRET)?.trim();

  if (!passkey || !sessionSecret) {
    throw new AppError("ADMIN_PASSKEY or ADMIN_SESSION_SECRET is missing", {
      status: 500,
      code: "AUTH_CONFIG_ERROR",
      publicDetail: "Authentication configuration is incomplete.",
    });
  }

  if (passkey === sessionSecret) {
    throw new AppError("ADMIN_SESSION_SECRET must differ from ADMIN_PASSKEY", {
      status: 500,
      code: "AUTH_CONFIG_ERROR",
      publicDetail: "Authentication configuration is invalid.",
    });
  }

  return { passkey, sessionSecret };
};`,
    },
  },
] as const;

export const getCaseStudyBySlug = (slug: string): CaseStudyEntry | null =>
  CASE_STUDIES.find((entry) => entry.project.slug === slug) ?? null;

export const getAdjacentCaseStudies = (
  slug: CaseStudySlug,
): { readonly prev: CaseStudyEntry; readonly next: CaseStudyEntry } => {
  const index = CASE_STUDIES.findIndex((entry) => entry.project.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const total = CASE_STUDIES.length;
  const prev = CASE_STUDIES[(safeIndex - 1 + total) % total];
  const next = CASE_STUDIES[(safeIndex + 1) % total];
  if (prev === undefined || next === undefined) {
    throw new Error("CASE_STUDIES must contain at least one entry.");
  }
  return { prev, next };
};
