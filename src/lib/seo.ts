import type { Metadata } from "next";
import { SITE_CONFIG } from "@/constants";

const BASE_URL = "https://savoria.com";
const OG_IMAGE  = `${BASE_URL}/og-image.jpg`;

/* ── Base metadata shared across all pages ── */
export const baseMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  authors:      [{ name: SITE_CONFIG.name, url: BASE_URL }],
  creator:      SITE_CONFIG.name,
  publisher:    SITE_CONFIG.name,
  formatDetection: { telephone: true, email: true, address: true },
  robots: {
    index:            true,
    follow:           true,
    googleBot: {
      index:               true,
      follow:              true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet":       -1,
    },
  },
};

/* ── Per-page metadata factory ── */
interface PageMetaOptions {
  title:       string;
  description: string;
  path:        string;
  image?:      string;
}

export function buildMetadata({
  title,
  description,
  path,
  image = OG_IMAGE,
}: PageMetaOptions): Metadata {
  const url        = `${BASE_URL}${path}`;
  const fullTitle  = `${title} | ${SITE_CONFIG.name}`;

  return {
    ...baseMetadata,
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type:        "website",
      locale:      "en_US",
      url,
      siteName:    SITE_CONFIG.name,
      title:       fullTitle,
      description,
      images: [
        {
          url,
          width:  1200,
          height: 630,
          alt:    fullTitle,
        },
      ],
    },
    twitter: {
      card:        "summary_large_image",
      site:        "@savoriarestaurant",
      creator:     "@savoriarestaurant",
      title:       fullTitle,
      description,
      images:      [image],
    },
  };
}

/* ── JSON-LD: Restaurant structured data ── */
export function restaurantJsonLd() {
  return {
    "@context":    "https://schema.org",
    "@type":       "Restaurant",
    name:          SITE_CONFIG.name,
    description:   SITE_CONFIG.description,
    url:           BASE_URL,
    telephone:     SITE_CONFIG.phone,
    email:         SITE_CONFIG.email,
    address: {
      "@type":          "PostalAddress",
      streetAddress:    "48 Gourmet Boulevard",
      addressLocality:  "Manhattan",
      addressRegion:    "NY",
      postalCode:       "10001",
      addressCountry:   "US",
    },
    geo: {
      "@type":    "GeoCoordinates",
      latitude:   40.7408,
      longitude: -74.0042,
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday"],     opens: "11:00", closes: "22:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Thursday"],                         opens: "11:00", closes: "23:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday","Saturday"],                opens: "11:00", closes: "00:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday"],                           opens: "10:00", closes: "21:00" },
    ],
    servesCuisine:   ["Modern American", "Italian", "French", "Contemporary"],
    priceRange:      "$$$",
    currenciesAccepted: "USD",
    paymentAccepted: "Cash, Credit Card",
    hasMap:          SITE_CONFIG.mapEmbed,
    sameAs: [
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.facebook,
      SITE_CONFIG.social.twitter,
    ],
    image: OG_IMAGE,
    aggregateRating: {
      "@type":       "AggregateRating",
      ratingValue:   "4.9",
      reviewCount:   "2847",
      bestRating:    "5",
      worstRating:   "1",
    },
  };
}

/* ── JSON-LD: BreadcrumbList ── */
export function breadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type":    "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type":   "ListItem",
      position:  index + 1,
      name:      item.name,
      item:      `${BASE_URL}${item.url}`,
    })),
  };
}
