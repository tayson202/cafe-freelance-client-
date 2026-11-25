"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function registerGsapPlugins() {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isCompactViewport(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 1023px)").matches;
}

/**
 * Reusable GSAP clip-path curtain + scale reveal for editorial photography.
 * Respects reduced motion by falling back to an immediate visible state.
 */
export function animateClipReveal(
  element: HTMLElement | null,
  options?: {
    trigger?: HTMLElement | null;
    start?: string;
    duration?: number;
    delay?: number;
    direction?: "up" | "down" | "left" | "center";
  }
) {
  if (!element) return;
  const { gsap } = registerGsapPlugins();

  if (prefersReducedMotion()) {
    gsap.set(element, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 });
    return;
  }

  const direction = options?.direction ?? "up";
  const initialClip =
    direction === "up"
      ? "inset(100% 0% 0% 0%)"
      : direction === "down"
      ? "inset(0% 0% 100% 0%)"
      : direction === "left"
      ? "inset(0% 100% 0% 0%)"
      : "inset(12% 12% 12% 12%)";

  gsap.fromTo(
    element,
    {
      clipPath: initialClip,
      scale: 1.08,
      opacity: 0.75,
    },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      scale: 1,
      opacity: 1,
      duration: options?.duration ?? 1.25,
      delay: options?.delay ?? 0,
      ease: "power3.out",
      scrollTrigger: options?.trigger
        ? {
            trigger: options.trigger,
            start: options.start ?? "top 82%",
            once: true,
          }
        : undefined,
    }
  );
}
