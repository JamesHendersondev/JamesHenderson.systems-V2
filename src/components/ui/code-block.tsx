import { cacheLife } from "next/cache";
import { createHighlighterCore, type HighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/cn";

export type SupportedCodeLang = "typescript" | "tsx" | "bash" | "json" | "sql" | "yaml";

let highlighterPromise: Promise<HighlighterCore> | undefined;

const getHighlighter = (): Promise<HighlighterCore> => {
  if (highlighterPromise === undefined) {
    highlighterPromise = createHighlighterCore({
      themes: [import("shiki/themes/github-light.mjs"), import("shiki/themes/github-dark.mjs")],
      langs: [
        import("shiki/langs/typescript.mjs"),
        import("shiki/langs/tsx.mjs"),
        import("shiki/langs/bash.mjs"),
        import("shiki/langs/json.mjs"),
        import("shiki/langs/sql.mjs"),
        import("shiki/langs/yaml.mjs"),
      ],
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
  return highlighter.codeToHtml(code, {
    lang,
    themes: {
      light: "github-light",
      dark: "github-dark",
    },
    defaultColor: false,
  });
};

const getCachedHighlightedCode = async (code: string, lang: SupportedCodeLang): Promise<string> => {
  "use cache";
  cacheLife("max");
  return renderHighlightedCode(code, lang);
};

interface CodeBlockProps {
  readonly code: string;
  readonly lang: SupportedCodeLang;
  readonly filename?: string;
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
  copyLabels = { copy: "Copy code", copied: "Copied", failed: "Failed" },
  className,
}: CodeBlockProps) => {
  const html = await getCachedHighlightedCode(code, lang);

  return (
    <figure className={cn("overflow-hidden rounded-sm border border-rule bg-surface", className)}>
      <figcaption className="flex items-center justify-between gap-3 border-b border-rule bg-canvas-subtle px-4 py-2">
        <span className="font-mono text-xs text-ink-muted">{filename ?? lang}</span>
        <CopyButton
          value={code}
          labelCopy={copyLabels.copy}
          labelCopied={copyLabels.copied}
          labelFailed={copyLabels.failed}
        />
      </figcaption>
      <div
        className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki renders exclusively from static author-supplied code literals at build/RSC time.
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </figure>
  );
};

export { CodeBlock };
