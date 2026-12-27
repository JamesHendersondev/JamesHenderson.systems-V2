interface VerificationAndRetroProps {
  readonly testsHeading: string;
  readonly testBadge: string;
  readonly verificationSummary: string;
  readonly retroHeading: string;
  readonly retroBody: string;
}

const VerificationAndRetro = ({
  testsHeading,
  testBadge,
  verificationSummary,
  retroHeading,
  retroBody,
}: VerificationAndRetroProps) => (
  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
    <article className="rounded-sm border border-rule bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold tracking-tight text-ink">{testsHeading}</h2>
        <span className="font-mono text-xs font-medium text-verified tabular-nums">
          {testBadge}
        </span>
      </div>
      <p className="mt-3 text-sm leading-[1.68] text-ink-body">{verificationSummary}</p>
    </article>

    <article className="rounded-sm border border-rule bg-surface p-6 sm:p-8">
      <h2 className="text-lg font-semibold tracking-tight text-ink">{retroHeading}</h2>
      <p className="mt-3 text-sm leading-[1.68] text-ink-body">{retroBody}</p>
    </article>
  </div>
);

export { VerificationAndRetro };
