import { cn } from "@/utils";

interface SkeletonCardProps {
  className?: string;
  variant?: "food" | "text" | "testimonial";
}

export function SkeletonCard({ className, variant = "food" }: SkeletonCardProps) {
  if (variant === "text") {
    return (
      <div className={cn("space-y-3", className)}>
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-5/6 rounded" />
      </div>
    );
  }

  if (variant === "testimonial") {
    return (
      <div className={cn("card-surface p-6 space-y-4", className)}>
        <div className="flex items-center gap-3">
          <div className="skeleton w-12 h-12 rounded-full shrink-0" />
          <div className="space-y-2 flex-1">
            <div className="skeleton h-3.5 w-32 rounded" />
            <div className="skeleton h-3 w-24 rounded" />
          </div>
        </div>
        <div className="skeleton h-3 w-24 rounded" />
        <div className="space-y-2">
          <div className="skeleton h-3.5 w-full rounded" />
          <div className="skeleton h-3.5 w-full rounded" />
          <div className="skeleton h-3.5 w-4/5 rounded" />
        </div>
      </div>
    );
  }

  // Food card skeleton
  return (
    <div className={cn("card-surface overflow-hidden", className)}>
      <div className="skeleton h-52 w-full" />
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="skeleton h-4 w-40 rounded" />
          <div className="skeleton h-4 w-14 rounded" />
        </div>
        <div className="space-y-1.5">
          <div className="skeleton h-3.5 w-full rounded" />
          <div className="skeleton h-3.5 w-4/5 rounded" />
        </div>
        <div className="skeleton h-3 w-24 rounded" />
      </div>
    </div>
  );
}

/** Grid of skeleton cards */
export function SkeletonGrid({ count = 6, className }: { count?: number; className?: string }) {
  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
