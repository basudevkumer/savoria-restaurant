import { Star } from "lucide-react";
import { cn } from "@/utils";
import { getStarArray } from "@/utils";

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
  className?: string;
}

const sizeMap = { sm: 12, md: 14, lg: 16 };

export function StarRating({
  rating,
  reviewCount,
  size = "sm",
  showCount = false,
  className,
}: StarRatingProps) {
  const stars = getStarArray(rating);
  const px = sizeMap[size];

  return (
    <div className={cn("flex items-center gap-1.5", className)} aria-label={`Rating: ${rating} out of 5`}>
      <div className="flex items-center gap-0.5">
        {stars.map((type, i) => (
          <Star
            key={i}
            size={px}
            className={cn(
              type === "empty"
                ? "text-[var(--border-strong)] fill-transparent"
                : "text-[var(--color-gold)] fill-[var(--color-gold)]"
            )}
          />
        ))}
      </div>
      <span className="caption text-[var(--text-muted)]">{rating.toFixed(1)}</span>
      {showCount && reviewCount !== undefined && (
        <span className="caption text-[var(--text-faint)]">({reviewCount})</span>
      )}
    </div>
  );
}
