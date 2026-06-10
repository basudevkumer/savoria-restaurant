import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { MainLayout }   from "@/components/layout";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CTASection }   from "@/components/sections/CTASection";
import { GalleryClient } from "./GalleryClient";

export const metadata: Metadata = buildMetadata({
  title:       "Gallery",
  description: "A visual journey through Savoria — our food, our space, our events, and our team.",
  path:        "/gallery",
});

export default function GalleryPage() {
  return (
    <MainLayout>
      {/* Hero */}
      <section className="section-pad bg-[var(--bg-subtle)] border-b border-[var(--border-default)]" aria-label="Gallery hero">
        <div className="container-custom">
          <SectionTitle
            eyebrow="Our Gallery"
            title="A Visual"
            titleAccent="Journey"
            subtitle="Every frame tells a story — from the kitchen to the table, from the team to the guests."
          />
        </div>
      </section>

      {/* Gallery grid */}
      <section className="section-pad bg-[var(--bg-base)]" aria-label="Gallery images">
        <div className="container-custom">
          <GalleryClient />
        </div>
      </section>

      <CTASection
        eyebrow="Like What You See?"
        title="Come Experience It"
        titleAccent="In Person"
        description="Photos only tell half the story. Reserve your table and live the full Savoria experience."
        primaryLabel="Book a Table"
        primaryHref="/reservation"
        secondaryLabel="View Menu"
        secondaryHref="/menu"
      />
    </MainLayout>
  );
}
