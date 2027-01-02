"use client";

import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

const ensureGsapPlugins = (): typeof gsap => {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin, DrawSVGPlugin);
    registered = true;
  }
  return gsap;
};

export { ensureGsapPlugins, gsap, ScrollTrigger };
