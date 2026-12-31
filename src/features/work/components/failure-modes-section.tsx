import { CodeBlock, type SupportedCodeLang } from "@/components/ui/code-block";

interface FailureModesSectionProps {
  readonly heading: string;
  readonly failureTitle: string;
  readonly failureBody: string;
  readonly filename: string;
  readonly lang: SupportedCodeLang;
  readonly code: string;
  readonly prehighlightedHtml?: string;
  readonly copyLabels: {
    readonly copy: string;
    readonly copied: string;
    readonly failed: string;
  };
}

const FailureModesSection = ({
  heading,
  failureTitle,
  failureBody,
  filename,
  lang,
  code,
  prehighlightedHtml,
  copyLabels,
}: FailureModesSectionProps) => (
  <div className="space-y-5">
    <h2 className="text-xl font-semibold tracking-tight text-ink">{heading}</h2>
    <div className="space-y-4 rounded-sm border border-rule bg-surface p-6 sm:p-8">
      <h3 className="text-base font-semibold text-ink">{failureTitle}</h3>
      <p className="max-w-[68ch] text-sm leading-[1.68] text-ink-body">{failureBody}</p>
      <CodeBlock
        code={code}
        lang={lang}
        filename={filename}
        copyLabels={copyLabels}
        {...(prehighlightedHtml !== undefined ? { prehighlightedHtml } : {})}
      />
    </div>
  </div>
);

export { FailureModesSection };
