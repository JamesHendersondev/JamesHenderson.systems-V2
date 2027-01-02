interface SchematicSvgProps {
  readonly title: string;
  readonly description: string;
  readonly mode?: "normal" | "failure";
}

const AuthGateSvg = ({ title, description, mode = "normal" }: SchematicSvgProps) => {
  const isFailure = mode === "failure";

  return (
    <svg
      viewBox="0 0 480 156"
      fill="none"
      role="img"
      aria-labelledby="fig-02-title fig-02-desc"
      className="h-auto w-full"
    >
      <title id="fig-02-title">{title}</title>
      <desc id="fig-02-desc">{description}</desc>

      <path
        d="M120 56 C146 56, 148 56, 174 56"
        stroke="var(--color-rule)"
        strokeWidth="1.5"
        className="schematic-wire"
      />
      <path
        d="M120 56 C146 56, 148 56, 174 56"
        stroke={isFailure ? "var(--color-error)" : "var(--color-signal)"}
        strokeWidth="1.75"
        className="packet-pulse"
      />

      <path
        d="M306 56 C332 56, 334 56, 360 56"
        stroke="var(--color-rule)"
        strokeWidth="1.5"
        strokeOpacity={isFailure ? 0.35 : 1}
        className="schematic-wire"
      />
      {!isFailure ? (
        <path
          d="M306 56 C332 56, 334 56, 360 56"
          stroke="var(--color-signal)"
          strokeWidth="1.75"
          className="packet-pulse"
        />
      ) : null}

      <path
        d="M240 94 C240 106, 240 110, 240 120"
        stroke="var(--color-error)"
        strokeWidth={isFailure ? "1.75" : "1.25"}
        strokeDasharray="3 3"
      />
      {isFailure ? (
        <path
          d="M240 94 C240 106, 240 110, 240 120"
          stroke="var(--color-error)"
          strokeWidth="2.2"
          className="packet-pulse"
        />
      ) : null}

      <rect
        x="16"
        y="24"
        width="104"
        height="64"
        rx="10"
        fill="var(--color-surface)"
        stroke="var(--color-rule)"
        strokeWidth="1.25"
      />
      <text
        x="68"
        y="54"
        textAnchor="middle"
        fill="var(--color-ink)"
        fontFamily="var(--font-mono)"
        fontSize="11.5"
        fontWeight="600"
      >
        Request
      </text>
      <text
        x="68"
        y="72"
        textAnchor="middle"
        fill="var(--color-ink-muted)"
        fontFamily="var(--font-mono)"
        fontSize="9.5"
      >
        {isFailure ? "bad hmac" : "untrusted"}
      </text>

      <rect
        x="174"
        y="18"
        width="132"
        height="76"
        rx="12"
        fill={isFailure ? "var(--color-error-tint)" : "var(--color-signal-tint)"}
        stroke={isFailure ? "var(--color-error)" : "var(--color-signal)"}
        strokeWidth="1.5"
      />
      <text
        x="240"
        y="50"
        textAnchor="middle"
        fill={isFailure ? "var(--color-error)" : "var(--color-signal-text)"}
        fontFamily="var(--font-mono)"
        fontSize="11.5"
        fontWeight="600"
      >
        Verify Key
      </text>
      <text
        x="240"
        y="69"
        textAnchor="middle"
        fill="var(--color-ink-body)"
        fontFamily="var(--font-mono)"
        fontSize="9.5"
      >
        REDIS SET NX · HMAC
      </text>

      <rect
        x="360"
        y="24"
        width="104"
        height="64"
        rx="10"
        fill="var(--color-surface)"
        stroke="var(--color-rule)"
        strokeOpacity={isFailure ? 0.35 : 1}
        strokeWidth="1.25"
      />
      <text
        x="412"
        y="54"
        textAnchor="middle"
        fill="var(--color-ink)"
        fillOpacity={isFailure ? 0.35 : 1}
        fontFamily="var(--font-mono)"
        fontSize="11.5"
        fontWeight="600"
      >
        Handler
      </text>
      <text
        x="412"
        y="72"
        textAnchor="middle"
        fill={isFailure ? "var(--color-ink-muted)" : "var(--color-verified)"}
        fillOpacity={isFailure ? 0.4 : 1}
        fontFamily="var(--font-mono)"
        fontSize="9.5"
      >
        {isFailure ? "BLOCKED" : "200 OK"}
      </text>

      <rect
        x="184"
        y="120"
        width="112"
        height="24"
        rx="12"
        fill="var(--color-error-tint)"
        stroke="var(--color-error)"
        strokeWidth={isFailure ? "1.6" : "1"}
      />
      <text
        x="240"
        y="135.5"
        textAnchor="middle"
        fill="var(--color-error)"
        fontFamily="var(--font-mono)"
        fontSize="9.5"
        fontWeight="600"
      >
        401 / 500 DROP
      </text>
    </svg>
  );
};

export { AuthGateSvg };
