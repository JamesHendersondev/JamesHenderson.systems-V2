interface SchematicSvgProps {
  readonly title: string;
  readonly description: string;
}

const OutboxRelaySvg = ({ title, description }: SchematicSvgProps) => (
  <svg
    viewBox="0 0 460 132"
    fill="none"
    role="img"
    aria-labelledby="fig-02-title fig-02-desc"
    className="h-auto w-full"
  >
    <title id="fig-02-title">{title}</title>
    <desc id="fig-02-desc">{description}</desc>

    <line
      x1="12"
      y1="66"
      x2="448"
      y2="66"
      stroke="var(--color-rule-subtle)"
      strokeWidth="1"
      strokeDasharray="3 4"
    />

    <rect
      x="16"
      y="34"
      width="112"
      height="64"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="72"
      y="62"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      DB Commit
    </text>
    <text
      x="72"
      y="80"
      textAnchor="middle"
      fill="var(--color-ink-muted)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      single tx
    </text>

    <line x1="128" y1="66" x2="168" y2="66" stroke="var(--color-ink)" strokeWidth="1.25" />
    <path
      d="M162 61 L169 66 L162 71"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="172"
      y="30"
      width="118"
      height="72"
      rx="3"
      fill="var(--color-signal-tint)"
      stroke="var(--color-signal)"
      strokeWidth="1.5"
    />
    <rect x="172" y="30" width="4" height="4" fill="var(--color-signal)" />
    <text
      x="231"
      y="62"
      textAnchor="middle"
      fill="var(--color-signal-text)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Outbox Row
    </text>
    <text
      x="231"
      y="80"
      textAnchor="middle"
      fill="var(--color-ink-body)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      durable intent
    </text>

    <line x1="290" y1="66" x2="330" y2="66" stroke="var(--color-signal)" strokeWidth="1.25" />
    <path
      d="M324 61 L331 66 L324 71"
      stroke="var(--color-signal)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="334"
      y="34"
      width="110"
      height="64"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="389"
      y="62"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Relay Worker
    </text>
    <text
      x="389"
      y="80"
      textAnchor="middle"
      fill="var(--color-ink-muted)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      idempotent
    </text>
  </svg>
);

export { OutboxRelaySvg };
