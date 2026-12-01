"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/* One registration point for the whole app. Import gsap from here, never from "gsap" directly. */
gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin, CustomEase, useGSAP);

/* Brand eases: "silk" settles like fabric, "snip" is the quick scissor close. */
CustomEase.create("silk", "0.22,1,0.36,1");
CustomEase.create("snip", "0.7,0,0.2,1");

if (typeof window !== "undefined") {
  /* Mobile address-bar show/hide must not re-layout every pin (80%+ of traffic is phones). */
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * Seconds until the page curtain has opened enough to show content. Intro
 * animations (hero, page intros, header) start after it, so they play in view
 * instead of behind the curtain.
 */
export const CURTAIN_REVEAL = 0.75;
export const DESKTOP = "(min-width: 1024px)";

export { gsap, MotionPathPlugin, ScrollTrigger, SplitText, useGSAP };
