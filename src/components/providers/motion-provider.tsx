"use client";

import { domAnimation, LazyMotion } from "motion/react";
import type { ReactNode } from "react";

interface MotionProviderProps {
  readonly children: ReactNode;
}

const MotionProvider = ({ children }: MotionProviderProps) => (
  <LazyMotion features={domAnimation} strict>
    {children}
  </LazyMotion>
);

export { MotionProvider };
