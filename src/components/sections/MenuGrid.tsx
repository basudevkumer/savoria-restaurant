"use client";

import { FoodCard } from "@/components/ui/FoodCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonGrid } from "@/components/ui/SkeletonCard";
import type { MenuItem } from "@/types";

interface MenuGridProps {
  items: MenuItem[];
  loading?: boolean;
  onClear?: () => void;
}

export function MenuGrid({ items, loading = false, onClear }: MenuGridProps) {
  if (loading) return <SkeletonGrid count={6} />;

  if (items.length === 0) {
    return (
      <EmptyState
        variant="menu"
        action={
          onClear && (
            <button onClick={onClear} className="btn btn-gold btn-sm">
              Clear Filters
            </button>
          )
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => (
        <FoodCard key={item.id} item={item} variant="default" />
      ))}
    </div>
  );
}
