import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const OUTPUT_PATH = path.resolve(import.meta.dirname, "../src/generated/build-meta.json");

const stub = {
  gitShortSha: "dev",
  builtAt: new Date().toISOString(),
  landingJsBytes: null,
  isStub: true,
  stack: [
    { name: "Next.js", version: "16.x", license: "MIT" },
    { name: "React", version: "19.x", license: "MIT" },
    { name: "Tailwind CSS", version: "4.x", license: "MIT" },
    { name: "Drizzle ORM", version: "0.45.x", license: "Apache-2.0" },
    { name: "Zod", version: "4.x", license: "MIT" },
  ],
  fonts: [
    { name: "Inter Variable", license: "OFL-1.1" },
    { name: "JetBrains Mono Variable", license: "OFL-1.1" },
    { name: "Newsreader Variable", license: "OFL-1.1" },
  ],
};

mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, `${JSON.stringify(stub, null, 2)}\n`, "utf8");
process.stdout.write(`Wrote dev stub: ${OUTPUT_PATH}\n`);
