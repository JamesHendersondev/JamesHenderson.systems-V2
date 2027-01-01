"use client";

import { useEffect, useRef, useState } from "react";

interface ScrambleLabelProps {
  readonly text: string;
  readonly className?: string;
}

const CHARS = "0123456789ABCDEF/+—";

const ScrambleLabel = ({ text, className }: ScrambleLabelProps) => {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplay(text);
  }, [text]);

  useEffect(
    () => () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    },
    [],
  );

  const handleEnter = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }

    let step = 0;
    const totalSteps = text.length;
    timerRef.current = window.setInterval(() => {
      step += 0.65;
      if (step >= totalSteps) {
        setDisplay(text);
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        return;
      }

      const next = [...text]
        .map((char, idx) => {
          if (char === " " || char === "·" || idx < step) {
            return char;
          }
          return CHARS[Math.floor(Math.random() * CHARS.length)] ?? char;
        })
        .join("");
      setDisplay(next);
    }, 28);
  };

  return (
    <span onPointerEnter={handleEnter} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
};

export { ScrambleLabel };
