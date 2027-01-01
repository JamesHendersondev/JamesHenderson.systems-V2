"use client";

import { ArrowRight, Check, RotateCcw, Send } from "lucide-react";
import { m, useReducedMotion } from "motion/react";

export type FoldSendStatus = "idle" | "submitting" | "success" | "error";

interface FoldSendButtonProps {
  readonly status: FoldSendStatus;
  readonly label: string;
  readonly pendingLabel: string;
  readonly successLabel: string;
  readonly retryLabel: string;
  readonly disabled?: boolean;
  readonly className?: string;
}

const FoldSendButton = ({
  status,
  label,
  pendingLabel,
  successLabel,
  retryLabel,
  disabled = false,
  className,
}: FoldSendButtonProps) => {
  const prefersReduced = Boolean(useReducedMotion());
  const isBusy = status === "submitting";
  const isDone = status === "success";
  const isError = status === "error";

  const text = isDone ? successLabel : isError ? retryLabel : isBusy ? pendingLabel : label;

  return (
    <m.button
      type="submit"
      disabled={disabled || isBusy}
      aria-busy={isBusy}
      {...(!disabled && !isBusy && !prefersReduced ? { whileTap: { scale: 0.97 } } : {})}
      transition={{ duration: 0.14 }}
      className={`pressable relative inline-flex min-h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-full border border-ink bg-ink px-6 py-2.5 text-sm font-medium text-canvas hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${className ?? ""}`.trim()}
    >
      <m.span
        key={status}
        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
        className="inline-flex items-center gap-2"
      >
        {isDone ? (
          <Check aria-hidden="true" className="h-4 w-4 text-verified" />
        ) : isError ? (
          <RotateCcw aria-hidden="true" className="h-4 w-4" />
        ) : isBusy ? (
          <m.span
            aria-hidden="true"
            {...(!prefersReduced ? { animate: { x: [0, 3, 0], y: [0, -3, 0] } } : {})}
            transition={{
              duration: 0.9,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="inline-flex"
          >
            <Send className="h-4 w-4" />
          </m.span>
        ) : (
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        )}
        <span>{text}</span>
      </m.span>
    </m.button>
  );
};

export { FoldSendButton };
