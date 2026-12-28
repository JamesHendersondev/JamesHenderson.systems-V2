import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

const REPO_ROOT = path.resolve(import.meta.dirname, "..");
const SNIPPETS_PATH = path.join(REPO_ROOT, "src/features/work/data/case-study-snippets.json");
const OUTPUT_PATH = path.join(REPO_ROOT, "src/generated/case-study-highlights.json");

const run = async () => {
  const raw = JSON.parse(readFileSync(SNIPPETS_PATH, "utf8"));
  const highlighter = await createHighlighterCore({
    themes: [import("shiki/themes/github-light.mjs"), import("shiki/themes/github-dark.mjs")],
    langs: [import("shiki/langs/typescript.mjs"), import("shiki/langs/bash.mjs")],
    engine: createJavaScriptRegexEngine(),
  });

  const highlight = (code, lang) =>
    highlighter.codeToHtml(code, {
      lang,
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      defaultColor: false,
    });

  const output = {};
  for (const [slug, entry] of Object.entries(raw)) {
    output[slug] = {
      failure: highlight(entry.failure.code, entry.failure.lang),
      verify: highlight(entry.verify.code, entry.verify.lang),
    };
  }

  highlighter.dispose();
  mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${JSON.stringify(output, null, 2)}\n`, "utf8");
  process.stdout.write(
    `Pre-highlighted ${Object.keys(output).length * 2} case study code blocks -> src/generated/case-study-highlights.json\n`,
  );
};

void run();
