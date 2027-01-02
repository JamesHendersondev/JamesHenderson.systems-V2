"use client";

import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Draggable } from "gsap/Draggable";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Flip } from "gsap/Flip";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

let registered = false;

const ensureGsapPlugins = (): typeof gsap => {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(
      ScrollTrigger,
      ScrambleTextPlugin,
      DrawSVGPlugin,
      MotionPathPlugin,
      SplitText,
      Draggable,
      Flip,
      CustomEase,
    );
    if (!CustomEase.get("annnimate")) {
      CustomEase.create("annnimate", "M0,0 C0.3,0.9 0.1,1 1,1");
    }
    if (!CustomEase.get("annnimateInOut")) {
      CustomEase.create("annnimateInOut", "M0,0 C0.7,0 0.16,1 1,1");
    }
    registered = true;
  }
  return gsap;
};

export { Draggable, ensureGsapPlugins, Flip, gsap, MotionPathPlugin, ScrollTrigger, SplitText };
