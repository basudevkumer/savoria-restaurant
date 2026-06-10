import Image from "next/image";
import { Clock, Flame, Leaf } from "lucide-react";
import { StarRating } from "./StarRating";
import { cn, formatPrice } from "@/utils";
import type { MenuItem } from "@/types";

interface FoodCardProps {
  item: MenuItem;
  className?: string;
  variant?: "default" | "compact" | "featured";
}

export function FoodCard({ item, className, variant = "default" }: FoodCardProps) {
  const discount = item.originalPrice
    ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
    : null;

  if (variant === "compact") {
    return (
      <div className={cn("card-surface flex gap-4 p-4 group", className)}>
        <div className="img-zoom w-20 h-20 rounded-lg overflow-hidden shrink-0">
          <Image
            src={item.image}
            alt={item.name}
            width={80}
            height={80}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-between flex-1 min-w-0">
          <div>
            <p className="heading-sm !text-[1rem] truncate">{item.name}</p>
            <StarRating rating={item.rating} size="sm" className="mt-0.5" />
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="label-gold">{formatPrice(item.price)}</span>
            <div className="flex items-center gap-1.5">
              {item.isVegetarian && <Leaf size={13} className="text-[var(--color-success)]" />}
              {item.isSpicy && <Flame size={13} className="text-orange-500" />}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "featured") {
    return (
      <div className={cn("card-surface overflow-hidden group", className)}>
        {/* Image */}
        <div className="img-zoom relative h-64 overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Badges overlay */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {item.isFeatured && (
              <span className="badge badge-gold">Featured</span>
            )}
            {discount && (
              <span className="badge badge-red">-{discount}%</span>
            )}
          </div>
          <div className="absolute top-3 right-3 flex gap-1.5">
            {item.isVegetarian && (
              <span className="badge badge-green flex items-center gap-1">
                <Leaf size={10} /> Veg
              </span>
            )}
            {item.isSpicy && (
              <span className="badge bg-orange-500/15 text-orange-500 border border-orange-500/25 flex items-center gap-1">
                <Flame size={10} /> Spicy
              </span>
            )}
          </div>
          {/* Gradient */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="heading-sm !text-[1.125rem] leading-snug">{item.name}</h3>
            <div className="text-right shrink-0">
              <span className="label-gold text-base">{formatPrice(item.price)}</span>
              {item.originalPrice && (
                <p className="caption line-through text-[var(--text-faint)]">
                  {formatPrice(item.originalPrice)}
                </p>
              )}
            </div>
          </div>

          <p className="text-sm-body line-clamp-2 mb-4">{item.description}</p>

          <div className="flex items-center justify-between">
            <StarRating rating={item.rating} reviewCount={item.reviewCount} showCount size="sm" />
            <div className="flex items-center gap-1 caption text-[var(--text-muted)]">
              <Clock size={12} />
              {item.prepTime}m
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className={cn("card-surface overflow-hidden group", className)}>
      <div className="img-zoom relative h-52 overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, 350px"
          className="object-cover transition-transform duration-600 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-1.5">
          {item.isPopular && <span className="badge badge-gold">Popular</span>}
          {discount && <span className="badge badge-red">-{discount}%</span>}
        </div>
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
          {item.isVegetarian && (
            <span className="w-6 h-6 rounded-full bg-[var(--color-success)]/20 border border-[var(--color-success)]/30 flex items-center justify-center">
              <Leaf size={11} className="text-[var(--color-success)]" />
            </span>
          )}
          {item.isSpicy && (
            <span className="w-6 h-6 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
              <Flame size={11} className="text-orange-500" />
            </span>
          )}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="heading-sm !text-[1rem] leading-snug line-clamp-1">{item.name}</h3>
          <span className="label-gold shrink-0">{formatPrice(item.price)}</span>
        </div>
        <p className="text-sm-body line-clamp-2 mb-3">{item.description}</p>
        <div className="flex items-center justify-between">
          <StarRating rating={item.rating} size="sm" />
          <div className="flex items-center gap-1 caption text-[var(--text-muted)]">
            <Clock size={11} />{item.prepTime}m
          </div>
        </div>
      </div>
    </div>
  );
}
