interface SchematicSvgProps {
  readonly title: string;
  readonly description: string;
}

const UnifiedWorkerSvg = ({ title, description }: SchematicSvgProps) => (
  <svg
    viewBox="0 0 460 132"
    fill="none"
    role="img"
    aria-labelledby="fig-unified-title fig-unified-desc"
    className="h-auto w-full"
  >
    <title id="fig-unified-title">{title}</title>
    <desc id="fig-unified-desc">{description}</desc>

    <rect
      x="16"
      y="34"
      width="114"
      height="64"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="73"
      y="61"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      App Shell
    </text>
    <text
      x="73"
      y="79"
      textAnchor="middle"
      fill="var(--color-ink-muted)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      Next.js 16 · OpenNext
    </text>

    <line x1="130" y1="66" x2="170" y2="66" stroke="var(--color-ink)" strokeWidth="1.25" />
    <path
      d="M164 61 L171 66 L164 71"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="174"
      y="30"
      width="112"
      height="72"
      rx="3"
      fill="var(--color-signal-tint)"
      stroke="var(--color-signal)"
      strokeWidth="1.5"
    />
    <rect x="174" y="30" width="4" height="4" fill="var(--color-signal)" />
    <text
      x="230"
      y="61"
      textAnchor="middle"
      fill="var(--color-signal-text)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Security Gate
    </text>
    <text
      x="230"
      y="79"
      textAnchor="middle"
      fill="var(--color-ink-body)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      ALTCHA + HMAC
    </text>

    <line x1="286" y1="66" x2="326" y2="66" stroke="var(--color-signal)" strokeWidth="1.25" />
    <path
      d="M320 61 L327 66 L320 71"
      stroke="var(--color-signal)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="330"
      y="34"
      width="114"
      height="64"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="387"
      y="61"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Neon + Upstash
    </text>
    <text
      x="387"
      y="79"
      textAnchor="middle"
      fill="var(--color-ink-muted)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      Drizzle + /24 IP
    </text>
  </svg>
);

export { UnifiedWorkerSvg };
