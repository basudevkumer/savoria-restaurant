import { SearchX, UtensilsCrossed } from "lucide-react";
import { cn } from "@/utils";

interface EmptyStateProps {
  variant?: "search" | "menu" | "generic";
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

const variants = {
  search: {
    icon: SearchX,
    title: "No results found",
    description: "Try adjusting your search or filters to find what you're looking for.",
  },
  menu: {
    icon: UtensilsCrossed,
    title: "No dishes found",
    description: "No dishes match your current filters. Try clearing filters or selecting a different category.",
  },
  generic: {
    icon: SearchX,
    title: "Nothing here yet",
    description: "Check back soon.",
  },
};

export function EmptyState({ variant = "generic", title, description, action, className }: EmptyStateProps) {
  const config = variants[variant];
  const Icon = config.icon;

  return (
    <div className={cn("flex flex-col items-center justify-center py-20 px-6 text-center", className)}>
      <span className="w-16 h-16 rounded-full bg-[var(--bg-subtle)] flex items-center justify-center mb-5">
        <Icon size={28} className="text-[var(--text-faint)]" strokeWidth={1.5} />
      </span>
      <h3 className="heading-sm !text-[1.125rem] mb-2">{title ?? config.title}</h3>
      <p className="text-base-body max-w-sm">{description ?? config.description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
