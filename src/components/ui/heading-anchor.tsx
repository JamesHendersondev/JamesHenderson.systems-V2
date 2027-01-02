"use client";

import { Check, Hash } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export interface HeadingAnchorProps {
  readonly id: string;
  readonly children: ReactNode;
  readonly level?: "h2" | "h3";
  readonly className?: string;
}

export const HeadingAnchor = ({ id, children, level = "h2", className }: HeadingAnchorProps) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const HeadingTag = level;

  useEffect(
    () => () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    },
    [],
  );

  const handleCopyLink = async () => {
    const url = new URL(window.location.href);
    url.hash = id;
    const shareableUrl = url.toString();

    try {
      await navigator.clipboard.writeText(shareableUrl);
      window.history.replaceState(null, "", `#${id}`);
      setCopied(true);
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      window.location.hash = id;
    }
  };

  return (
    <HeadingTag
      id={id}
      className={cn("group/anchor relative flex scroll-mt-24 items-center gap-2", className)}
    >
      <span>{children}</span>
      <button
        type="button"
        onClick={() => void handleCopyLink()}
        aria-label={`Copy link to section ${id}`}
        title="Copy section link"
        className="pressable inline-flex h-6 w-6 items-center justify-center rounded-md text-ink-muted transition-opacity duration-150 hover:bg-canvas-subtle hover:text-ink focus-visible:opacity-100 group-hover/anchor:opacity-100"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-verified" aria-hidden="true" />
        ) : (
          <Hash className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
      {copied ? (
        <output className="font-mono text-[11px] font-medium text-verified animate-in fade-in duration-150">
          Copied
        </output>
      ) : null}
    </HeadingTag>
  );
};
