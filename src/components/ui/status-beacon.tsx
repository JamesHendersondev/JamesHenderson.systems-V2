import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type BeaconVariant = "signal" | "verified" | "error" | "muted";

interface StatusBeaconProps extends ComponentProps<"span"> {
  readonly variant?: BeaconVariant;
  readonly pulse?: boolean;
}

const VARIANT_MAP: Record<BeaconVariant, { ping: string; dot: string }> = {
  signal: {
    ping: "bg-signal",
    dot: "bg-signal",
  },
  verified: {
    ping: "bg-verified",
    dot: "bg-verified",
  },
  error: {
    ping: "bg-error",
    dot: "bg-error",
  },
  muted: {
    ping: "bg-ink-muted",
    dot: "bg-ink-muted",
  },
};

export const StatusBeacon = ({
  variant = "signal",
  pulse = true,
  className,
  ...props
}: StatusBeaconProps) => {
  const colors = VARIANT_MAP[variant];

  return (
    <span
      aria-hidden="true"
      className={cn("relative inline-flex h-2 w-2 shrink-0 items-center justify-center", className)}
      {...props}
    >
      {pulse ? (
        <span
          className={cn(
            "absolute inline-flex h-full w-full animate-ping rounded-full opacity-65 motion-reduce:hidden",
            colors.ping,
          )}
        />
      ) : null}
      <span className={cn("relative inline-flex h-1.5 w-1.5 rounded-full", colors.dot)} />
    </span>
  );
};
