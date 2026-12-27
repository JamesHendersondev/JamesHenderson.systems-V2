interface SchematicSvgProps {
  readonly title: string;
  readonly description: string;
}

const CommitPipelineSvg = ({ title, description }: SchematicSvgProps) => (
  <svg
    viewBox="0 0 460 132"
    fill="none"
    role="img"
    aria-labelledby="fig-commit-title fig-commit-desc"
    className="h-auto w-full"
  >
    <title id="fig-commit-title">{title}</title>
    <desc id="fig-commit-desc">{description}</desc>

    <rect
      x="16"
      y="20"
      width="112"
      height="54"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="72"
      y="44"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      git diff -z
    </text>
    <text
      x="72"
      y="61"
      textAnchor="middle"
      fill="var(--color-ink-muted)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      6-pattern shield
    </text>

    <line x1="128" y1="47" x2="168" y2="47" stroke="var(--color-ink)" strokeWidth="1.25" />
    <path
      d="M162 42 L169 47 L162 52"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="172"
      y="16"
      width="116"
      height="62"
      rx="3"
      fill="var(--color-signal-tint)"
      stroke="var(--color-signal)"
      strokeWidth="1.5"
    />
    <rect x="172" y="16" width="4" height="4" fill="var(--color-signal)" />
    <text
      x="230"
      y="44"
      textAnchor="middle"
      fill="var(--color-signal-text)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Ollama / Gemini
    </text>
    <text
      x="230"
      y="61"
      textAnchor="middle"
      fill="var(--color-ink-body)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      local default
    </text>

    <line x1="288" y1="47" x2="328" y2="47" stroke="var(--color-signal)" strokeWidth="1.25" />
    <path
      d="M322 42 L329 47 L322 52"
      stroke="var(--color-signal)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="332"
      y="20"
      width="112"
      height="54"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="388"
      y="44"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      commit -F -
    </text>
    <text
      x="388"
      y="61"
      textAnchor="middle"
      fill="var(--color-ink-muted)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      tree hash check
    </text>

    <line
      x1="388"
      y1="74"
      x2="388"
      y2="96"
      stroke="var(--color-error)"
      strokeWidth="1.25"
      strokeDasharray="3 3"
    />
    <path
      d="M384 91 L388 97 L392 91"
      stroke="var(--color-error)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="332"
      y="99"
      width="112"
      height="26"
      rx="3"
      fill="var(--color-error-tint)"
      stroke="var(--color-error)"
      strokeWidth="1.25"
    />
    <text
      x="388"
      y="116"
      textAnchor="middle"
      fill="var(--color-error)"
      fontFamily="var(--font-mono)"
      fontSize="10"
      fontWeight="600"
    >
      abort on drift
    </text>
  </svg>
);

export { CommitPipelineSvg };
