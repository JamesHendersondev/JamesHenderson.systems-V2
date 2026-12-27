"use client";

import { Check, Copy, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type CopyState = "idle" | "copied" | "error";

interface CopyButtonProps {
  readonly value: string;
  readonly labelCopy: string;
  readonly labelCopied: string;
  readonly labelFailed: string;
  readonly className?: string;
}

const CopyButton = ({ value, labelCopy, labelCopied, labelFailed, className }: CopyButtonProps) => {
  const [status, setStatus] = useState<CopyState>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    },
    [],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("error");
    }

    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setStatus("idle");
    }, 2000);
  };

  const label = status === "copied" ? labelCopied : status === "error" ? labelFailed : labelCopy;

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border border-rule bg-canvas px-2.5 py-1",
        "font-mono text-xs font-medium text-ink-body transition-colors hover:border-ink/40 hover:text-ink",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
        status === "error" ? "border-error text-error" : "",
        className,
      )}
    >
      {status === "copied" ? (
        <Check className="h-3.5 w-3.5 text-verified" aria-hidden="true" />
      ) : status === "error" ? (
        <TriangleAlert className="h-3.5 w-3.5 text-error" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span>{label}</span>
    </button>
  );
};

export { CopyButton };
