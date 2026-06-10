import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider }      from "@/providers/ThemeProvider";
import { ScrollProgressBar }  from "@/components/ui/ScrollProgressBar";
import { ScrollToTop }        from "@/components/ui/ScrollToTop";
import { baseMetadata, restaurantJsonLd } from "@/lib/seo";
import { SITE_CONFIG }        from "@/constants";

export const metadata: Metadata = {
  ...baseMetadata,
  title: {
    default:  `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "fine dining", "restaurant New York", "Manhattan restaurant",
    "savoria", "gourmet", "reservation", "chef tasting menu",
    "best restaurant NYC", "romantic dinner NYC",
  ],
};

export const viewport: Viewport = {
  width:        "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF7F2" },
    { media: "(prefers-color-scheme: dark)",  color: "#0D0B08" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = restaurantJsonLd();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <ScrollProgressBar />
          {children}
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
