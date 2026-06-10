"use client";

import dynamic from "next/dynamic";

/* Dynamic imports are valid in Client Components */
const FeaturedDishesSection = dynamic(
  () => import("./FeaturedDishesSection").then((m) => m.FeaturedDishesSection)
);
const PopularMenuSection = dynamic(
  () => import("./PopularMenuSection").then((m) => m.PopularMenuSection)
);
const TestimonialsSection = dynamic(
  () => import("./TestimonialsSection").then((m) => m.TestimonialsSection)
);
const FAQSection = dynamic(
  () => import("./FAQSection").then((m) => m.FAQSection)
);
const NewsletterSection = dynamic(
  () => import("./NewsletterSection").then((m) => m.NewsletterSection)
);

export function BelowFoldSections() {
  return (
    <>
      <FeaturedDishesSection />
      <PopularMenuSection />
      <TestimonialsSection />
      <FAQSection />
      <NewsletterSection />
    </>
  );
}
