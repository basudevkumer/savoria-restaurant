import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays } from "lucide-react";

interface CTASectionProps {
  eyebrow?: string;
  title?: string;
  titleAccent?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  bgImage?: string;
}

export function CTASection({
  eyebrow = "Reserve Your Experience",
  title = "Ready for an",
  titleAccent = "Unforgettable Evening?",
  description = "Whether it's an intimate dinner for two or a grand celebration, our team is ready to craft a perfect experience for you.",
  primaryLabel = "Book a Table",
  primaryHref = "/reservation",
  secondaryLabel = "Explore Menu",
  secondaryHref = "/menu",
  bgImage = "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80",
}: CTASectionProps) {
  return (
    <section className="relative py-28 overflow-hidden" aria-label="Call to action">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={bgImage}
          alt="Restaurant ambiance"
          fill
          className="object-cover"
          sizes="100vw"
          priority={false}
        />
        <div className="absolute inset-0 bg-[#0D0B08]/80" />
        {/* Gold vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0B08]/60 via-transparent to-[#0D0B08]/60" />
      </div>

      <div className="relative container-custom text-center">
        {eyebrow && <p className="label-gold mb-4">{eyebrow}</p>}

        <h2 className="heading-xl !text-[#F5EFE6] mb-6 text-balance">
          {title}{" "}
          <span className="text-italic-accent">{titleAccent}</span>
        </h2>

        <p className="text-xl-body !text-[#C8B99A] max-w-xl mx-auto mb-10">
          {description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href={primaryHref} className="btn btn-gold btn-lg">
            <CalendarDays size={17} />
            {primaryLabel}
          </Link>
          <Link href={secondaryHref} className="btn btn-outline btn-lg !border-[rgba(255,255,255,0.25)] !text-[#F5EFE6] hover:!border-[var(--color-gold)] hover:!text-[var(--color-gold)]">
            {secondaryLabel}
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
