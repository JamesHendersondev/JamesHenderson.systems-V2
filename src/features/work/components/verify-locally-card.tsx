import { ArrowUpRight } from "lucide-react";
import { CodeBlock } from "@/components/ui/code-block";
import type { VerifiedFileLink } from "@/features/work/data/case-studies";
import { toSafeHref } from "@/lib/safe-href";

interface VerifyLocallyCardProps {
  readonly heading: string;
  readonly subtitle: string;
  readonly commands: string;
  readonly commandsHtml?: string;
  readonly filesHeading: string;
  readonly files: readonly VerifiedFileLink[];
  readonly ciNote?: string;
  readonly copyLabels: {
    readonly copy: string;
    readonly copied: string;
    readonly failed: string;
  };
}

const VerifyLocallyCard = ({
  heading,
  subtitle,
  commands,
  commandsHtml,
  filesHeading,
  files,
  ciNote,
  copyLabels,
}: VerifyLocallyCardProps) => (
  <div className="space-y-4 rounded-sm border border-rule bg-surface p-6 sm:p-8">
    <div>
      <h3 className="text-lg font-semibold tracking-tight text-ink">{heading}</h3>
      <p className="mt-1 max-w-[68ch] text-sm text-ink-body">{subtitle}</p>
    </div>

    <CodeBlock
      code={commands}
      lang="bash"
      filename="verify.sh"
      copyLabels={copyLabels}
      {...(commandsHtml !== undefined ? { prehighlightedHtml: commandsHtml } : {})}
    />

    {ciNote !== undefined ? (
      <p className="rounded-xs border border-rule-subtle bg-canvas/70 px-3.5 py-2.5 font-mono text-xs text-ink-muted">
        {ciNote}
      </p>
    ) : null}

    <div className="pt-2">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
        {filesHeading}
      </p>
      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {files.map((file) => {
          const safeHref = toSafeHref(file.href);
          if (safeHref === null) {
            return null;
          }
          return (
            <li key={file.href}>
              <a
                href={safeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-10 flex-col justify-center rounded-xs border border-rule-subtle bg-canvas/60 px-3.5 py-2 transition-colors hover:border-ink/40 hover:bg-canvas-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                <span className="inline-flex items-center justify-between gap-2 text-xs font-medium text-ink">
                  <span>{file.label}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-150 ease-draft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-text"
                  />
                </span>
                <span className="mt-0.5 truncate font-mono text-[11px] text-ink-muted">
                  {file.path}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  </div>
);

export { VerifyLocallyCard };
