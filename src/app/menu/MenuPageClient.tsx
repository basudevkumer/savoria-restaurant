"use client";

import { MenuFilterBar } from "@/components/sections/MenuFilterBar";
import { MenuGrid }      from "@/components/sections/MenuGrid";
import { useMenuFilter } from "@/hooks/useMenuFilter";
import { PRICE_RANGE }   from "@/constants";

export function MenuPageClient() {
  const { filters, setFilters, results } = useMenuFilter();

  const clearFilters = () =>
    setFilters({
      search:    "",
      category:  "all",
      minPrice:  PRICE_RANGE.min,
      maxPrice:  PRICE_RANGE.max,
      minRating: 0,
      sortBy:    "default",
    });

  return (
    <div className="flex flex-col gap-8">
      {/* Filter bar */}
      <div className="card-surface p-6">
        <MenuFilterBar
          filters={filters}
          onChange={setFilters}
          totalResults={results.length}
        />
      </div>

      {/* Results grid */}
      <MenuGrid
        items={results}
        onClear={clearFilters}
      />
    </div>
  );
}
