"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GALLERY_IMAGES } from "@/data";
import { staggerCards, fadeUp } from "@/animations/gsap";
import { cn } from "@/utils";

export function GalleryPreviewSection() {
  const preview   = GALLERY_IMAGES.slice(0, 6);
  const titleRef  = useRef<HTMLDivElement>(null);
  const gridRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const anims: Array<gsap.core.Tween | gsap.core.Timeline> = [];

    if (titleRef.current) anims.push(fadeUp(titleRef.current, { trigger: titleRef.current }));
    if (gridRef.current) {
      anims.push(
        staggerCards(Array.from(gridRef.current.children), {
          trigger: gridRef.current,
          stagger: 0.08,
          y: 24,
        })
      );
    }
    return () => anims.forEach((a) => a.kill());
  }, []);

  return (
    <section className="section-pad bg-[var(--bg-base)]" aria-label="Gallery preview">
      <div className="container-custom">
        <div
          ref={titleRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <SectionTitle
            eyebrow="Our Gallery"
            title="A Glimpse of"
            titleAccent="Savoria"
            align="left"
            className="md:max-w-lg"
          />
          <Link href="/gallery" className="btn btn-outline btn-sm shrink-0">
            View All Photos <ArrowRight size={14} />
          </Link>
        </div>

        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {preview.map((img, i) => (
            <div
              key={img.id}
              className={cn(
                "img-zoom rounded-xl overflow-hidden group relative",
                i === 0 || i === 3 ? "row-span-2 aspect-[3/4]" : "aspect-square"
              )}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#0D0B08]/0 group-hover:bg-[#0D0B08]/40 transition-colors duration-300 flex items-center justify-center">
                <span className="badge badge-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300 capitalize">
                  {img.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
