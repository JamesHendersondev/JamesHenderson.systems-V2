import { createHighlighterCore, type HighlighterCore, type LanguageInput } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/cn";

export type SupportedCodeLang = "typescript" | "tsx" | "bash" | "json" | "sql" | "yaml";

const LANG_LOADERS: Readonly<Record<SupportedCodeLang, LanguageInput>> = {
  typescript: () => import("shiki/langs/typescript.mjs"),
  tsx: () => import("shiki/langs/tsx.mjs"),
  bash: () => import("shiki/langs/bash.mjs"),
  json: () => import("shiki/langs/json.mjs"),
  sql: () => import("shiki/langs/sql.mjs"),
  yaml: () => import("shiki/langs/yaml.mjs"),
};

let highlighterPromise: Promise<HighlighterCore> | undefined;
const loadedLangs = new Map<SupportedCodeLang, Promise<void>>();

const getHighlighter = (): Promise<HighlighterCore> => {
  if (highlighterPromise === undefined) {
    highlighterPromise = createHighlighterCore({
      themes: [import("shiki/themes/github-light.mjs"), import("shiki/themes/github-dark.mjs")],
      langs: [],
      engine: createJavaScriptRegexEngine(),
    });
  }
  return highlighterPromise;
};

export const renderHighlightedCode = async (
  code: string,
  lang: SupportedCodeLang,
): Promise<string> => {
  const highlighter = await getHighlighter();
  let langPromise = loadedLangs.get(lang);
  if (langPromise === undefined) {
    langPromise = highlighter.loadLanguage(LANG_LOADERS[lang]);
    loadedLangs.set(lang, langPromise);
  }
  await langPromise;

  return highlighter.codeToHtml(code, {
    lang,
    themes: {
      light: "github-light",
      dark: "github-dark",
    },
    defaultColor: false,
  });
};

interface CodeBlockProps {
  readonly code: string;
  readonly lang: SupportedCodeLang;
  readonly filename?: string;
  readonly prehighlightedHtml?: string;
  readonly copyLabels?: {
    readonly copy: string;
    readonly copied: string;
    readonly failed: string;
  };
  readonly className?: string;
}

const CodeBlock = async ({
  code,
  lang,
  filename,
  prehighlightedHtml,
  copyLabels = { copy: "Copy code", copied: "Copied", failed: "Failed" },
  className,
}: CodeBlockProps) => {
  const html = prehighlightedHtml ?? (await renderHighlightedCode(code, lang));

  return (
    <figure className={cn("overflow-hidden rounded-xl border border-rule bg-surface", className)}>
      <figcaption className="flex items-center justify-between gap-3 border-b border-rule bg-canvas-subtle/70 px-4 py-2.5">
        <span translate="no" className="font-mono text-xs text-ink-muted">
          {filename ?? lang}
        </span>
        <CopyButton
          value={code}
          labelCopy={copyLabels.copy}
          labelCopied={copyLabels.copied}
          labelFailed={copyLabels.failed}
        />
      </figcaption>
      <div
        data-lenis-prevent
        translate="no"
        className="code-numbered overflow-x-auto p-4 font-mono text-[13px] leading-relaxed"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki renders exclusively from static author-supplied code literals at build/RSC time.
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </figure>
  );
};

export { CodeBlock };
