export interface QualityLayerItem {
  readonly label: string;
  readonly detail: string;
}

interface VerificationAndRetroProps {
  readonly testsHeading: string;
  readonly testBadge: string;
  readonly verificationSummary: string;
  readonly qualityLayersHeading: string;
  readonly qualityLayers: readonly QualityLayerItem[];
  readonly retroHeading: string;
  readonly retroBody: string;
}

const VerificationAndRetro = ({
  testsHeading,
  testBadge,
  verificationSummary,
  qualityLayersHeading,
  qualityLayers,
  retroHeading,
  retroBody,
}: VerificationAndRetroProps) => (
  <div className="space-y-6">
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

    <div className="rounded-sm border border-rule bg-surface p-6 sm:p-8">
      <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
        {qualityLayersHeading}
      </h3>
      <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {qualityLayers.map((layer) => (
          <div key={layer.label} className="rounded-xs border border-rule-subtle bg-canvas/60 p-4">
            <dt className="font-mono text-xs font-semibold text-ink">{layer.label}</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-ink-body">{layer.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  </div>
);

export { VerificationAndRetro };
