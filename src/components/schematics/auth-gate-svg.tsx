interface SchematicSvgProps {
  readonly title: string;
  readonly description: string;
}

const AuthGateSvg = ({ title, description }: SchematicSvgProps) => (
  <svg
    viewBox="0 0 460 132"
    fill="none"
    role="img"
    aria-labelledby="fig-03-title fig-03-desc"
    className="h-auto w-full"
  >
    <title id="fig-03-title">{title}</title>
    <desc id="fig-03-desc">{description}</desc>

    <rect
      x="16"
      y="20"
      width="104"
      height="54"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="68"
      y="51"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Request
    </text>

    <line x1="120" y1="47" x2="162" y2="47" stroke="var(--color-ink)" strokeWidth="1.25" />
    <path
      d="M156 42 L163 47 L156 52"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="166"
      y="16"
      width="128"
      height="62"
      rx="3"
      fill="var(--color-signal-tint)"
      stroke="var(--color-signal)"
      strokeWidth="1.5"
    />
    <rect x="166" y="16" width="4" height="4" fill="var(--color-signal)" />
    <text
      x="230"
      y="44"
      textAnchor="middle"
      fill="var(--color-signal-text)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Verify Key
    </text>
    <text
      x="230"
      y="62"
      textAnchor="middle"
      fill="var(--color-ink-body)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      zod + hmac
    </text>

    <line x1="294" y1="47" x2="334" y2="47" stroke="var(--color-signal)" strokeWidth="1.25" />
    <path
      d="M328 42 L335 47 L328 52"
      stroke="var(--color-signal)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="338"
      y="20"
      width="106"
      height="54"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="391"
      y="51"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Handler
    </text>

    <line
      x1="230"
      y1="78"
      x2="230"
      y2="96"
      stroke="var(--color-error)"
      strokeWidth="1.25"
      strokeDasharray="3 3"
    />
    <path
      d="M226 91 L230 97 L234 91"
      stroke="var(--color-error)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="176"
      y="99"
      width="108"
      height="26"
      rx="3"
      fill="var(--color-error-tint)"
      stroke="var(--color-error)"
      strokeWidth="1.25"
    />
    <text
      x="230"
      y="116"
      textAnchor="middle"
      fill="var(--color-error)"
      fontFamily="var(--font-mono)"
      fontSize="10"
      fontWeight="600"
    >
      401 / 500 drop
    </text>
  </svg>
);

export { AuthGateSvg };
