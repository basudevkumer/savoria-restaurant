"use client";

import { useEffect, useState } from "react";

/** Returns current scrollY value */
export function useScrollY(): number {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return scrollY;
}

/** Returns true when page is scrolled past threshold (default 80px) */
export function useScrolled(threshold = 80): boolean {
  const scrollY = useScrollY();
  return scrollY > threshold;
}
