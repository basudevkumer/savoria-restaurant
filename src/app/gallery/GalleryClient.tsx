"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { GALLERY_IMAGES } from "@/data";
import { cn } from "@/utils";
import type { GalleryCategory } from "@/types";

const TABS: { id: GalleryCategory | "all"; label: string }[] = [
  { id: "all",      label: "All"       },
  { id: "food",     label: "Food"      },
  { id: "interior", label: "Interior"  },
  { id: "events",   label: "Events"    },
  { id: "team",     label: "Team"      },
];

export function GalleryClient() {
  const [active, setActive]   = useState<GalleryCategory | "all">("all");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = active === "all"
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter((img) => img.category === active);

  const currentIndex = filtered.findIndex((img) => img.src === lightbox);

  const prev = () => {
    if (currentIndex <= 0) return;
    setLightbox(filtered[currentIndex - 1].src);
  };

  const next = () => {
    if (currentIndex >= filtered.length - 1) return;
    setLightbox(filtered[currentIndex + 1].src);
  };

  return (
    <>
      {/* Category filter tabs */}
      <div
        className="flex items-center gap-2 flex-wrap justify-center mb-10"
        role="tablist"
        aria-label="Filter gallery by category"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={active === tab.id}
            onClick={() => setActive(tab.id)}
            className={cn(
              "px-5 py-2 rounded-full caption transition-all duration-200",
              active === tab.id
                ? "bg-[var(--color-gold)] text-[#1A1208] shadow-[var(--shadow-gold)]"
                : "bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:bg-[var(--border-default)] hover:text-[var(--text-primary)]"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Masonry grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
        {filtered.map((img) => (
          <button
            key={img.id}
            onClick={() => setLightbox(img.src)}
            aria-label={`View ${img.alt}`}
            className="break-inside-avoid block w-full img-zoom rounded-xl overflow-hidden group relative focus-visible:outline-2 focus-visible:outline-[var(--color-gold)] focus-visible:outline-offset-2"
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-[#0D0B08]/0 group-hover:bg-[#0D0B08]/40 transition-colors duration-300 flex items-end p-4">
              <span className="badge badge-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300 capitalize">
                {img.category}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[300] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          {/* Close */}
          <button
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors duration-200"
          >
            <X size={20} />
          </button>

          {/* Prev */}
          {currentIndex > 0 && (
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-xl transition-colors duration-200"
            >
              ‹
            </button>
          )}

          {/* Image */}
          <div
            className="relative max-w-5xl max-h-[85vh] w-full rounded-2xl overflow-hidden anim-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox}
              alt={filtered[currentIndex]?.alt ?? "Gallery image"}
              width={1200}
              height={800}
              className="w-full h-auto max-h-[85vh] object-contain"
              priority
            />
          </div>

          {/* Next */}
          {currentIndex < filtered.length - 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-xl transition-colors duration-200"
            >
              ›
            </button>
          )}

          {/* Counter */}
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 caption text-white/60">
            {currentIndex + 1} / {filtered.length}
          </p>
        </div>
      )}
    </>
  );
}
