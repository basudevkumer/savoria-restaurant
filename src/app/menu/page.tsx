import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { MainLayout }      from "@/components/layout";
import { SectionTitle }    from "@/components/ui/SectionTitle";
import { CTASection }      from "@/components/sections/CTASection";
import { MenuPageClient }  from "./MenuPageClient";
import { MENU_CATEGORIES } from "@/constants";

export const metadata: Metadata = buildMetadata({
  title:       "Menu",
  description: "Explore our full menu — from hand-crafted starters and artisan pasta to premium grills, fresh seafood, and decadent desserts.",
  path:        "/menu",
});

export default function MenuPage() {
  return (
    <MainLayout>

      {/* Page Hero */}
      <section
        className="section-pad bg-[var(--bg-subtle)] border-b border-[var(--border-default)]"
        aria-label="Menu hero"
      >
        <div className="container-custom">
          <SectionTitle
            eyebrow="Our Menu"
            title="Explore Our"
            titleAccent="Culinary World"
            subtitle="Every dish is crafted with seasonal ingredients, classical technique, and genuine passion."
          />

          {/* Category summary pills */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {MENU_CATEGORIES.map((cat) => (
              <span key={cat.id} className="badge badge-gold">
                {cat.icon} {cat.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="section-pad bg-[var(--bg-base)]" aria-label="Menu items">
        <div className="container-custom">
          <MenuPageClient />
        </div>
      </section>

      <CTASection
        eyebrow="Ready to Dine?"
        title="Book Your"
        titleAccent="Table Tonight"
        description="Reserve your spot and let us take care of the rest."
        primaryLabel="Reserve Now"
        primaryHref="/reservation"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </MainLayout>
  );
}
