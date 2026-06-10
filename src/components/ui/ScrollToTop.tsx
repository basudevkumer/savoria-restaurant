"use client";

import { useScrolled } from "@/hooks/useScrollY";
import { ArrowUp } from "lucide-react";
import { cn } from "@/utils";

export function ScrollToTop() {
  const visible = useScrolled(400);

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      onClick={scrollTop}
      aria-label="Scroll to top"
      className={cn(
        "fixed bottom-6 right-6 z-50",
        "w-11 h-11 rounded-full",
        "flex items-center justify-center",
        "bg-[var(--color-gold)] text-[#1A1208]",
        "shadow-[var(--shadow-gold)]",
        "border border-[rgba(255,255,255,0.2)]",
        "transition-all duration-300 ease-out",
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
      )}
    >
      <ArrowUp size={18} strokeWidth={2.5} />
    </button>
  );
}
