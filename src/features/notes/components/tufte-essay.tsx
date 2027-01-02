/* cspell:words sidenote */
import { CodeBlock, type SupportedCodeLang } from "@/components/ui/code-block";
import { DraftReveal } from "@/components/ui/draft-reveal";

interface TufteEssayProps {
  readonly paragraphOne: string;
  readonly paragraphTwo: string;
  readonly sidenoteHeading: string;
  readonly sidenoteBody?: string;
  readonly codeSnippet?: {
    readonly filename: string;
    readonly lang: SupportedCodeLang;
    readonly code: string;
  };
  readonly copyLabels: {
    readonly copy: string;
    readonly copied: string;
    readonly failed: string;
  };
}

const TufteEssay = ({
  paragraphOne,
  paragraphTwo,
  sidenoteHeading,
  sidenoteBody,
  codeSnippet,
  copyLabels,
}: TufteEssayProps) => (
  <article className="pb-14">
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,62ch)_minmax(0,240px)] lg:items-start lg:gap-12 lg:px-12">
      <div className="space-y-6 font-serif text-[1.0625rem] leading-[1.68] text-pretty text-ink">
        <p>{paragraphOne}</p>
        {codeSnippet !== undefined && codeSnippet.code.trim() !== "" ? (
          <DraftReveal distance={10}>
            <CodeBlock
              code={codeSnippet.code}
              lang={codeSnippet.lang}
              filename={codeSnippet.filename}
              copyLabels={copyLabels}
              className="font-sans"
            />
          </DraftReveal>
        ) : null}
        <p>{paragraphTwo}</p>
      </div>

      {sidenoteBody !== undefined && sidenoteBody.trim() !== "" ? (
        <DraftReveal delay={0.08} distance={10}>
          <aside className="rounded-xs border-l-2 border-signal bg-canvas-subtle/60 px-4 py-3 text-xs leading-relaxed text-ink-body lg:mt-1 lg:border-l lg:border-rule lg:bg-transparent lg:py-1">
            <p className="font-mono font-medium uppercase tracking-[0.06em] text-ink-muted">
              {sidenoteHeading}
            </p>
            <p className="mt-2 font-serif text-sm leading-[1.6] text-ink-body">{sidenoteBody}</p>
          </aside>
        </DraftReveal>
      ) : null}
    </div>
  </article>
);

export { TufteEssay };
