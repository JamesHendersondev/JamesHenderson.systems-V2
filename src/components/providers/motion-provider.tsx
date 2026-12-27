"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

interface MotionProviderProps {
  readonly children: ReactNode;
}

const MotionProvider = ({ children }: MotionProviderProps) => (
  <MotionConfig reducedMotion="user">
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  </MotionConfig>
);

export { MotionProvider };
