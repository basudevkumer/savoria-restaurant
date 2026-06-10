"use client";

import { useState, useMemo } from "react";
import { MENU_ITEMS } from "@/data";
import { PRICE_RANGE } from "@/constants";
import type { FilterState } from "@/types";

const DEFAULT_FILTERS: FilterState = {
  search:    "",
  category:  "all",
  minPrice:  PRICE_RANGE.min,
  maxPrice:  PRICE_RANGE.max,
  minRating: 0,
  sortBy:    "default",
};

export function useMenuFilter() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const results = useMemo(() => {
    let items = [...MENU_ITEMS];

    // Search
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      items = items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Category
    if (filters.category !== "all") {
      items = items.filter((i) => i.category === filters.category);
    }

    // Price
    items = items.filter(
      (i) => i.price >= filters.minPrice && i.price <= filters.maxPrice
    );

    // Rating
    if (filters.minRating > 0) {
      items = items.filter((i) => i.rating >= filters.minRating);
    }

    // Sort
    switch (filters.sortBy) {
      case "price-asc":
        items.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        items.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        items.sort((a, b) => b.rating - a.rating);
        break;
      case "popular":
        items.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));
        break;
    }

    return items;
  }, [filters]);

  return { filters, setFilters, results };
}
