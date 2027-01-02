interface SchematicSvgProps {
  readonly title: string;
  readonly description: string;
  readonly mode?: "normal" | "failure";
}

const OutboxRelaySvg = ({ title, description, mode = "normal" }: SchematicSvgProps) => {
  const isFailure = mode === "failure";

  return (
    <svg
      viewBox="0 0 480 156"
      fill="none"
      role="img"
      aria-labelledby="fig-01-title fig-01-desc"
      className="h-auto w-full"
    >
      <title id="fig-01-title">{title}</title>
      <desc id="fig-01-desc">{description}</desc>

      <path
        d="M126 68 C150 68, 150 68, 174 68"
        stroke="var(--color-rule)"
        strokeWidth="1.5"
        className="schematic-wire"
      />
      <path
        d="M126 68 C150 68, 150 68, 174 68"
        stroke="var(--color-signal)"
        strokeWidth="1.75"
        className="packet-pulse"
      />
      <path
        d="M306 68 C330 68, 330 68, 354 68"
        stroke="var(--color-rule)"
        strokeWidth="1.5"
        className="schematic-wire"
      />
      <path
        d="M306 68 C330 68, 330 68, 354 68"
        stroke={isFailure ? "var(--color-error)" : "var(--color-signal)"}
        strokeWidth="1.75"
        className="packet-pulse"
      />

      {isFailure ? (
        <>
          <path
            d="M409 102 C409 130, 325 130, 306 102"
            stroke="var(--color-verified)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M409 102 C409 130, 325 130, 306 102"
            stroke="var(--color-verified)"
            strokeWidth="2"
            className="packet-pulse"
          />
        </>
      ) : null}

      <rect
        x="16"
        y="34"
        width="110"
        height="68"
        rx="10"
        fill="var(--color-surface)"
        stroke="var(--color-rule)"
        strokeWidth="1.25"
      />
      <text
        x="71"
        y="64"
        textAnchor="middle"
        fill="var(--color-ink)"
        fontFamily="var(--font-mono)"
        fontSize="11.5"
        fontWeight="600"
      >
        DB Commit
      </text>
      <text
        x="71"
        y="83"
        textAnchor="middle"
        fill="var(--color-ink-muted)"
        fontFamily="var(--font-mono)"
        fontSize="9.5"
      >
        single tx
      </text>

      <rect
        x="174"
        y="28"
        width="132"
        height="80"
        rx="12"
        fill="var(--color-signal-tint)"
        stroke="var(--color-signal)"
        strokeWidth="1.5"
      />
      <text
        x="240"
        y="62"
        textAnchor="middle"
        fill="var(--color-signal-text)"
        fontFamily="var(--font-mono)"
        fontSize="11.5"
        fontWeight="600"
      >
        Outbox Row
      </text>
      <text
        x="240"
        y="82"
        textAnchor="middle"
        fill="var(--color-ink-body)"
        fontFamily="var(--font-mono)"
        fontSize="9.5"
      >
        ATOMIC TX
      </text>

      <rect
        x="354"
        y="34"
        width="110"
        height="68"
        rx="10"
        fill={isFailure ? "var(--color-error-tint)" : "var(--color-surface)"}
        stroke={isFailure ? "var(--color-error)" : "var(--color-rule)"}
        strokeWidth="1.25"
      />
      <text
        x="409"
        y="64"
        textAnchor="middle"
        fill={isFailure ? "var(--color-error)" : "var(--color-ink)"}
        fontFamily="var(--font-mono)"
        fontSize="11.5"
        fontWeight="600"
      >
        {isFailure ? "Crash / Retry" : "Relay Worker"}
      </text>
      <text
        x="409"
        y="83"
        textAnchor="middle"
        fill="var(--color-ink-muted)"
        fontFamily="var(--font-mono)"
        fontSize="9.5"
      >
        IDEMPOTENT DEL
      </text>

      <rect
        x="184"
        y="126"
        width="112"
        height="20"
        rx="10"
        fill="var(--color-verified-tint)"
        stroke="var(--color-verified)"
        strokeWidth="1"
      />
      <text
        x="240"
        y="139.5"
        textAnchor="middle"
        fill="var(--color-verified)"
        fontFamily="var(--font-mono)"
        fontSize="9"
        fontWeight="600"
      >
        {isFailure ? "SAFE RE-RUN" : "AT-LEAST-ONCE"}
      </text>
    </svg>
  );
};

export { OutboxRelaySvg };
