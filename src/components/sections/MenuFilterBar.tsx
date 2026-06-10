"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { MENU_CATEGORIES, PRICE_RANGE } from "@/constants";
import { cn } from "@/utils";
import type { FilterState, MenuCategory } from "@/types";

interface MenuFilterBarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  totalResults: number;
}

export function MenuFilterBar({ filters, onChange, totalResults }: MenuFilterBarProps) {
  const set = (patch: Partial<FilterState>) => onChange({ ...filters, ...patch });

  const hasActiveFilters =
    filters.search !== "" ||
    filters.category !== "all" ||
    filters.minRating > 0 ||
    filters.maxPrice < PRICE_RANGE.max ||
    filters.sortBy !== "default";

  const reset = () =>
    onChange({
      search: "",
      category: "all",
      minPrice: PRICE_RANGE.min,
      maxPrice: PRICE_RANGE.max,
      minRating: 0,
      sortBy: "default",
    });

  return (
    <div className="flex flex-col gap-5">

      {/* Search + Sort row */}
      <div className="flex flex-col sm:flex-row gap-3">

        {/* Search */}
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-faint)] pointer-events-none"
          />
          <input
            type="search"
            value={filters.search}
            onChange={(e) => set({ search: e.target.value })}
            placeholder="Search dishes, ingredients..."
            aria-label="Search menu"
            className="form-input !pl-10 !pr-10"
          />
          {filters.search && (
            <button
              onClick={() => set({ search: "" })}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[var(--text-faint)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-all"
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2 shrink-0">
          <SlidersHorizontal size={15} className="text-[var(--text-muted)] shrink-0" />
          <select
            value={filters.sortBy}
            onChange={(e) => set({ sortBy: e.target.value as FilterState["sortBy"] })}
            aria-label="Sort dishes"
            className="form-input !w-auto !py-2.5 cursor-pointer"
          >
            <option value="default">Default Order</option>
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
        </div>
      </div>

      {/* Category pills */}
      <div
        className="flex items-center gap-2 flex-wrap"
        role="group"
        aria-label="Filter by category"
      >
        <button
          onClick={() => set({ category: "all" })}
          aria-pressed={filters.category === "all"}
          className={cn(
            "px-4 py-1.5 rounded-full caption transition-all duration-200",
            filters.category === "all"
              ? "bg-[var(--color-gold)] text-[#1A1208] shadow-[var(--shadow-gold)]"
              : "bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:bg-[var(--border-default)] hover:text-[var(--text-primary)]"
          )}
        >
          All
        </button>
        {MENU_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => set({ category: cat.id as MenuCategory })}
            aria-pressed={filters.category === cat.id}
            className={cn(
              "flex items-center gap-1.5 px-4 py-1.5 rounded-full caption transition-all duration-200",
              filters.category === cat.id
                ? "bg-[var(--color-gold)] text-[#1A1208] shadow-[var(--shadow-gold)]"
                : "bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:bg-[var(--border-default)] hover:text-[var(--text-primary)]"
            )}
          >
            <span className="text-sm leading-none">{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Rating + Price row */}
      <div className="flex flex-wrap items-center gap-4">

        {/* Min rating */}
        <div className="flex items-center gap-3">
          <span className="label-gold">Min Rating:</span>
          <div className="flex items-center gap-1.5">
            {[0, 3, 4, 4.5].map((r) => (
              <button
                key={r}
                onClick={() => set({ minRating: r })}
                aria-pressed={filters.minRating === r}
                className={cn(
                  "px-3 py-1 rounded-full caption transition-all duration-200",
                  filters.minRating === r
                    ? "bg-[var(--color-gold)] text-[#1A1208]"
                    : "bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:bg-[var(--border-default)]"
                )}
              >
                {r === 0 ? "Any" : `${r}+★`}
              </button>
            ))}
          </div>
        </div>

        {/* Max price */}
        <div className="flex items-center gap-3">
          <span className="label-gold">Max Price:</span>
          <div className="flex items-center gap-1.5">
            {[PRICE_RANGE.max, 80, 50, 30].map((p) => (
              <button
                key={p}
                onClick={() => set({ maxPrice: p })}
                aria-pressed={filters.maxPrice === p}
                className={cn(
                  "px-3 py-1 rounded-full caption transition-all duration-200",
                  filters.maxPrice === p
                    ? "bg-[var(--color-gold)] text-[#1A1208]"
                    : "bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:bg-[var(--border-default)]"
                )}
              >
                {p === PRICE_RANGE.max ? "Any" : `$${p}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results count + clear */}
      <div className="flex items-center justify-between pt-1 border-t border-[var(--border-default)]">
        <p className="caption text-[var(--text-muted)]">
          <span className="text-[var(--color-gold)] font-semibold">{totalResults}</span>
          {" "}dish{totalResults !== 1 ? "es" : ""} found
        </p>
        {hasActiveFilters && (
          <button
            onClick={reset}
            className="flex items-center gap-1.5 caption text-[var(--text-muted)] hover:text-[var(--color-error)] transition-colors duration-200"
          >
            <X size={13} /> Clear all filters
          </button>
        )}
      </div>
    </div>
  );
}
