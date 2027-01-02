"use client";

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

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const FOLD_PATHS = [
  {
    id: "body",
    open: "M4 12 Q2 11 4 10.4 L26 3.8 Q29 3 28 6 L21 28 Q20.4 30 19.3 28 L14 18 Q13.8 17.5 13.2 17.2 Z",
    folded: "M4 9 Q2 7 5 7.4 L29 11 Q31 11.4 29 13 L9 27 Q7 28 8 26 L11 16 Q11.2 15.4 10.5 15 Z",
    fillOpacity: 0,
    strokeWidth: 2.1,
  },
  {
    id: "crease",
    open: "M14 18 L27.5 4.5",
    folded: "M11 15.5 L29 12",
    fillOpacity: 0,
    strokeWidth: 2,
  },
  {
    id: "wing",
    open: "M14 18 L14 18 L14 18",
    folded: "M11 15.5 L16 22 L17 14.5",
    fillOpacity: 0.28,
    strokeWidth: 1.4,
  },
] as const;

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
    <div className="flex w-full justify-center">
      <m.button
        type="submit"
        disabled={disabled || isBusy}
        aria-busy={isBusy}
        data-state={status}
        initial={false}
        animate={{
          width: isBusy ? "64px" : "100%",
        }}
        transition={{ duration: prefersReduced ? 0 : 0.34, ease: EASE_OUT }}
        {...(!disabled && !isBusy && !prefersReduced ? { whileTap: { scale: 0.965 } } : {})}
        className={`relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full border border-ink bg-ink px-6 text-sm font-medium text-canvas transition-colors hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${className ?? ""}`.trim()}
      >
        <span className="inline-flex items-center justify-center gap-2.5">
          <span className="relative grid h-5 w-5 shrink-0 place-items-center perspective-[160px]">
            {isDone ? (
              <svg
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="h-5 w-5 overflow-visible text-verified"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <m.path
                  d="M5.5 16 L12.5 23 L26.5 9"
                  initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.38, ease: EASE_OUT }}
                />
              </svg>
            ) : isError ? (
              <m.svg
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="h-5 w-5 text-error"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={prefersReduced ? false : { rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.28, ease: EASE_OUT }}
              >
                <path d="M5 11 A12 12 0 1 1 5 21 M5 4 V12 H13" />
              </m.svg>
            ) : (
              <m.svg
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="h-5 w-5 overflow-visible"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                {...(isBusy && !prefersReduced
                  ? {
                      animate: {
                        y: [0, -2.5, 0],
                        rotate: [0, -6, 0],
                        rotateX: [0, 22, 0],
                      },
                      transition: {
                        duration: 1.0,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      },
                    }
                  : { animate: { y: 0, rotate: 0, rotateX: 0 } })}
              >
                {FOLD_PATHS.map((part) => (
                  <m.path
                    key={part.id}
                    initial={false}
                    fill="currentColor"
                    fillOpacity={part.fillOpacity}
                    strokeWidth={part.strokeWidth}
                    animate={{
                      d: isBusy ? part.folded : part.open,
                      opacity: part.id === "wing" ? (isBusy ? 0.9 : 0) : 1,
                    }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.34,
                      ease: EASE_OUT,
                    }}
                  />
                ))}
              </m.svg>
            )}
          </span>

          <m.span
            initial={false}
            animate={{
              opacity: isBusy ? 0 : 1,
              width: isBusy ? 0 : "auto",
            }}
            transition={{ duration: prefersReduced ? 0 : 0.22, ease: EASE_OUT }}
            className="overflow-hidden whitespace-nowrap"
          >
            {text}
          </m.span>
        </span>

        <span className="sr-only" aria-live="polite">
          {isBusy ? pendingLabel : isDone ? successLabel : isError ? retryLabel : ""}
        </span>
      </m.button>
    </div>
  );
};

export { FoldSendButton };
