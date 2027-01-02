export interface ImprovementRowItem {
  readonly id: string;
  readonly problem: string;
  readonly rootCause: string;
  readonly solution: string;
  readonly verification: string;
  readonly evidence: string;
  readonly status: string;
}

interface ImprovementTableProps {
  readonly heading: string;
  readonly subtitle: string;
  readonly cols: {
    readonly problem: string;
    readonly rootCause: string;
    readonly solution: string;
    readonly verification: string;
    readonly evidence: string;
  };
  readonly rows: readonly ImprovementRowItem[];
}

const ImprovementTable = ({ heading, subtitle, cols, rows }: ImprovementTableProps) => (
  <div className="space-y-4">
    <div>
      <h2 className="text-xl font-medium tracking-tight text-ink">{heading}</h2>
      <p className="mt-1 max-w-[68ch] text-sm text-ink-body">{subtitle}</p>
    </div>

    <ul className="space-y-4 md:hidden">
      {rows.map((row) => (
        <li key={row.id} className="space-y-3 rounded-xl border border-rule bg-surface p-5 text-sm">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <p className="font-medium text-ink">{row.problem}</p>
            <span className="rounded-full border border-rule bg-canvas px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
              {row.status}
            </span>
          </div>
          <dl className="space-y-2.5 border-t border-rule-subtle pt-3 text-xs">
            <div>
              <dt className="font-mono uppercase text-ink-muted">{cols.rootCause}</dt>
              <dd className="mt-1 text-sm text-ink-body">{row.rootCause}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase text-ink-muted">{cols.solution}</dt>
              <dd className="mt-1 text-sm text-ink-body">{row.solution}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase text-ink-muted">{cols.verification}</dt>
              <dd className="mt-1 text-sm text-ink-body">{row.verification}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase text-ink-muted">{cols.evidence}</dt>
              <dd translate="no" className="mt-1 font-mono text-xs text-ink-muted">
                {row.evidence}
              </dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>

    <div className="hidden overflow-hidden rounded-xl border border-rule bg-surface md:block">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{heading}</caption>
        <thead className="border-b border-rule bg-canvas-subtle/60 font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              {cols.problem}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {cols.rootCause}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {cols.solution}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {cols.verification}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {cols.evidence}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-rule">
          {rows.map((row) => (
            <tr key={row.id} className="align-top">
              <td className="px-4 py-4 font-medium text-ink">
                <div>{row.problem}</div>
                <span className="mt-1.5 inline-block rounded-full border border-rule bg-canvas px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink-muted">
                  {row.status}
                </span>
              </td>
              <td className="px-4 py-4 text-ink-body">{row.rootCause}</td>
              <td className="px-4 py-4 text-ink-body">{row.solution}</td>
              <td className="px-4 py-4 text-ink-body">{row.verification}</td>
              <td translate="no" className="px-4 py-4 font-mono text-xs text-ink-muted">
                {row.evidence}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export { ImprovementTable };
