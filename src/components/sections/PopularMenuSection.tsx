"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FoodCard } from "@/components/ui/FoodCard";
import { MENU_CATEGORIES } from "@/constants";
import { MENU_ITEMS } from "@/data";
import { cn } from "@/utils";
import type { MenuCategory } from "@/types";

const DISPLAY_CATEGORIES = MENU_CATEGORIES.slice(0, 5);

export function PopularMenuSection() {
  const [active, setActive] = useState<MenuCategory | "all">("all");

  const items = MENU_ITEMS.filter((item) => {
    const matchCat = active === "all" || item.category === active;
    return matchCat && item.isPopular;
  }).slice(0, 6);

  return (
    <section className="section-pad bg-[var(--bg-surface)]" aria-label="Popular menu">
      <div className="container-custom">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionTitle
            eyebrow="Most Loved"
            title="Popular"
            titleAccent="Dishes"
            align="left"
            className="md:max-w-lg"
          />
          <Link href="/menu" className="btn btn-outline btn-sm shrink-0">
            Full Menu <ArrowRight size={14} />
          </Link>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 flex-wrap mb-10" role="tablist" aria-label="Filter by category">
          <button
            role="tab"
            aria-selected={active === "all"}
            onClick={() => setActive("all")}
            className={cn(
              "px-5 py-2 rounded-full caption transition-all duration-200",
              active === "all"
                ? "bg-[var(--color-gold)] text-[#1A1208] shadow-[var(--shadow-gold)]"
                : "bg-[var(--bg-muted)] text-[var(--text-muted)] hover:bg-[var(--border-default)] hover:text-[var(--text-primary)]"
            )}
          >
            All
          </button>
          {DISPLAY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={active === cat.id}
              onClick={() => setActive(cat.id)}
              className={cn(
                "flex items-center gap-1.5 px-5 py-2 rounded-full caption transition-all duration-200",
                active === cat.id
                  ? "bg-[var(--color-gold)] text-[#1A1208] shadow-[var(--shadow-gold)]"
                  : "bg-[var(--bg-muted)] text-[var(--text-muted)] hover:bg-[var(--border-default)] hover:text-[var(--text-primary)]"
              )}
            >
              <span className="text-sm leading-none">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <FoodCard key={item.id} item={item} variant="default" />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="heading-sm !text-[1rem] text-[var(--text-muted)]">No popular dishes in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
