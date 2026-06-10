"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/utils";
import type { FAQItem } from "@/types";

interface AccordionProps {
  items: FAQItem[];
  className?: string;
  allowMultiple?: boolean;
}

interface AccordionItemProps {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}

function AccordionItem({ item, isOpen, onToggle }: AccordionItemProps) {
  return (
    <div
      className={cn(
        "border border-[var(--border-default)] rounded-xl overflow-hidden",
        "transition-all duration-200",
        isOpen && "border-[var(--color-gold)] shadow-[var(--shadow-sm)]"
      )}
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`accordion-${item.id}`}
        id={`accordion-btn-${item.id}`}
        className={cn(
          "w-full flex items-center justify-between gap-4 px-6 py-5 text-left",
          "transition-colors duration-200",
          isOpen
            ? "bg-[rgba(201,169,110,0.05)]"
            : "bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)]"
        )}
      >
        <span className="heading-sm !text-[1rem] !font-normal">{item.question}</span>
        <span
          className={cn(
            "w-7 h-7 rounded-full flex items-center justify-center shrink-0",
            "border transition-all duration-300",
            isOpen
              ? "bg-[var(--color-gold)] border-[var(--color-gold)] text-[#1A1208] rotate-0"
              : "border-[var(--border-strong)] text-[var(--text-muted)]"
          )}
        >
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>

      {/* Answer panel — CSS height transition */}
      <div
        id={`accordion-${item.id}`}
        role="region"
        aria-labelledby={`accordion-btn-${item.id}`}
        className={cn(
          "overflow-hidden transition-all duration-300 ease-out",
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-6 pb-5 pt-2">
          <p className="text-base-body">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export function Accordion({ items, className, allowMultiple = false }: AccordionProps) {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (!allowMultiple) next.clear();
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          isOpen={openIds.has(item.id)}
          onToggle={() => toggle(item.id)}
        />
      ))}
    </div>
  );
}
