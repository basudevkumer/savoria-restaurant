"use client";

import { useEffect, useRef, type ElementType } from "react";
import { fadeUp, staggerCards, slideInLeft, slideInRight, scaleIn } from "@/animations/gsap";
import { cn } from "@/utils";

type AnimationType = "fadeUp" | "stagger" | "slideLeft" | "slideRight" | "scaleIn";

interface AnimatedSectionProps {
  children: React.ReactNode;
  animation?: AnimationType;
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
}

export function AnimatedSection({
  children,
  animation = "fadeUp",
  className,
  delay = 0,
  duration,
  stagger = 0.1,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    let anim: gsap.core.Tween | gsap.core.Timeline | undefined;

    switch (animation) {
      case "fadeUp":
        anim = fadeUp(ref.current, { trigger: ref.current, delay, duration });
        break;
      case "stagger":
        anim = staggerCards(Array.from(ref.current.children), {
          trigger: ref.current,
          stagger,
          duration,
        });
        break;
      case "slideLeft":
        anim = slideInLeft(ref.current, { trigger: ref.current, delay, duration });
        break;
      case "slideRight":
        anim = slideInRight(ref.current, { trigger: ref.current, delay, duration });
        break;
      case "scaleIn":
        anim = scaleIn(ref.current, { trigger: ref.current, delay, duration });
        break;
    }

    return () => { anim?.kill(); };
  }, [animation, delay, duration, stagger]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
