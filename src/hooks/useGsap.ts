"use client";

import { useEffect, useRef } from "react";
import { fadeUp, staggerCards, imageReveal, slideInLeft, slideInRight, scaleIn } from "@/animations/gsap";

/* ── useGsapFadeUp ── */
export function useGsapFadeUp<T extends HTMLElement>(options?: {
  delay?: number;
  y?: number;
  duration?: number;
  start?: string;
}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = (window as typeof window & { gsap?: { context: (fn: () => void, scope: Element) => { revert: () => void } } })
      .gsap?.context;

    /* Simple approach without context for compatibility */
    const anim = fadeUp(ref.current, { trigger: ref.current, ...options });
    return () => { anim.kill(); };
  }, [options]);

  return ref;
}

/* ── useGsapStagger ── */
export function useGsapStagger<T extends HTMLElement>(options?: {
  stagger?: number;
  y?: number;
  duration?: number;
}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;
    const children = ref.current.children;
    if (!children.length) return;

    const anim = staggerCards(Array.from(children), {
      trigger: ref.current,
      ...options,
    });
    return () => { anim.kill(); };
  }, [options]);

  return ref;
}

/* ── useGsapImageReveal ── */
export function useGsapImageReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;
    const anim = imageReveal(ref.current, { trigger: ref.current });
    return () => { anim.kill(); };
  }, []);

  return ref;
}

/* ── useGsapSlideIn ── */
export function useGsapSlideIn<T extends HTMLElement>(
  direction: "left" | "right" = "left",
  options?: { delay?: number; duration?: number }
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;
    const fn = direction === "left" ? slideInLeft : slideInRight;
    const anim = fn(ref.current, { trigger: ref.current, ...options });
    return () => { anim.kill(); };
  }, [direction, options]);

  return ref;
}

/* ── useGsapScaleIn ── */
export function useGsapScaleIn<T extends HTMLElement>(options?: {
  delay?: number;
  duration?: number;
}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;
    const anim = scaleIn(ref.current, { trigger: ref.current, ...options });
    return () => { anim.kill(); };
  }, [options]);

  return ref;
}
