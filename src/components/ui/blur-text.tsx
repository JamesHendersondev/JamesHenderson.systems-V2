"use client";

import { m, useReducedMotion } from "motion/react";

interface BlurTextProps {
  readonly text: string;
  readonly className?: string;
  readonly delayOffset?: number;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const buildWordTokens = (
  text: string,
): readonly { readonly word: string; readonly key: string }[] => {
  const seen = new Map<string, number>();
  return text.split(" ").map((word) => {
    const count = (seen.get(word) ?? 0) + 1;
    seen.set(word, count);
    return { word, key: `${word}#${count}` };
  });
};

const BlurText = ({ text, className, delayOffset = 0 }: BlurTextProps) => {
  const prefersReduced = Boolean(useReducedMotion());
  const wordTokens = buildWordTokens(text);

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {wordTokens.map((token, idx) => (
        <m.span
          key={token.key}
          aria-hidden="true"
          className="inline-block will-change-[transform,filter,opacity]"
          initial={{ opacity: 0, y: 16, scale: 1.04, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          transition={{
            duration: 0.56,
            delay: delayOffset + idx * 0.06,
            ease: EASE_OUT,
          }}
        >
          {token.word}
          {idx < wordTokens.length - 1 ? "\u00A0" : ""}
        </m.span>
      ))}
    </span>
  );
};

export { BlurText };
