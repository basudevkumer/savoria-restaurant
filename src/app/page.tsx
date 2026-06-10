import { MainLayout }            from "@/components/layout";
import { HeroSection }           from "@/components/sections/HeroSection";
import { AboutPreviewSection }   from "@/components/sections/AboutPreviewSection";
import { WhyChooseUsSection }    from "@/components/sections/WhyChooseUsSection";
import { GalleryPreviewSection } from "@/components/sections/GalleryPreviewSection";
import { LocationSection }       from "@/components/sections/LocationSection";
import { CTASection }            from "@/components/sections/CTASection";
import { BelowFoldSections }     from "@/components/sections/BelowFoldSections";

export default function HomePage() {
  return (
    <MainLayout>
      <HeroSection />
      <BelowFoldSections />
      <AboutPreviewSection />
      <WhyChooseUsSection />
      <CTASection />
      <GalleryPreviewSection />
      <LocationSection />
    </MainLayout>
  );
}
