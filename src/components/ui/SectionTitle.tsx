import { cn } from "@/utils";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  titleAccent?: string;   
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  titleAccent,
  subtitle,
  align = "center",
  className,
}: SectionTitleProps) {
  const alignClass = {
    left:   "items-start text-left",
    center: "items-center text-center",
    right:  "items-end text-right",
  }[align];

  return (
    <div className={cn("flex flex-col gap-3", alignClass, className)}>
      {eyebrow && (
        <div className="section-eyebrow justify-center">
          <span className="label-gold">{eyebrow}</span>
        </div>
      )}

      <h2 className="heading-lg text-balance">
        {title}{" "}
        {titleAccent && (
          <span className="text-italic-accent">{titleAccent}</span>
        )}
      </h2>

      {subtitle && (
        <p className={cn("text-xl-body max-w-2xl", align === "center" && "mx-auto")}>
          {subtitle}
        </p>
      )}

      <div className={cn("divider-gold", align !== "center" && "!mx-0")} />
    </div>
  );
}
