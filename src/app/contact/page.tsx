import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Image from "next/image";
import { MainLayout }      from "@/components/layout";
import { SectionTitle }    from "@/components/ui/SectionTitle";
import { LocationSection } from "@/components/sections/LocationSection";
import { ContactForm }     from "./ContactForm";
import { SITE_CONFIG, OPENING_HOURS } from "@/constants";
import { Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title:       "Contact",
  description: "Get in touch with Savoria — for reservations, private dining, events, or any enquiry.",
  path:        "/contact",
});

export default function ContactPage() {
  return (
    <MainLayout>

      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] overflow-hidden" aria-label="Contact hero">
        <Image
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=85"
          alt="Savoria restaurant bar"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="hero-overlay" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--bg-base)] to-transparent" />
        <div className="relative h-full flex items-center">
          <div className="container-custom">
            <p className="label-gold mb-3">We&apos;d Love to Hear From You</p>
            <h1 className="heading-xl !text-[#F5EFE6]">
              Get in <span className="text-italic-accent">Touch</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Contact grid */}
      <section className="section-pad bg-[var(--bg-base)]" aria-label="Contact information and form">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">

            {/* Left panel */}
            <div className="lg:col-span-2 flex flex-col gap-6 lg:sticky lg:top-32">
              <SectionTitle
                eyebrow="Contact Us"
                title="Let's Start a"
                titleAccent="Conversation"
                align="left"
              />
              <p className="text-base-body">
                Whether it&apos;s a question about our menu, a special event inquiry, or
                feedback about your visit — we read every message and respond promptly.
              </p>

              {/* Quick contact cards */}
              <div className="flex flex-col gap-3">
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="card-surface p-4 flex items-center gap-4 group hover:border-[var(--color-gold)]"
                >
                  <span className="w-10 h-10 rounded-full bg-[rgba(201,169,110,0.12)] flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-[var(--color-gold)]" />
                  </span>
                  <div>
                    <p className="label-gold mb-0.5">Phone</p>
                    <p className="text-base-body group-hover:text-[var(--color-gold)] transition-colors">
                      {SITE_CONFIG.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="card-surface p-4 flex items-center gap-4 group hover:border-[var(--color-gold)]"
                >
                  <span className="w-10 h-10 rounded-full bg-[rgba(201,169,110,0.12)] flex items-center justify-center shrink-0">
                    <Mail size={16} className="text-[var(--color-gold)]" />
                  </span>
                  <div>
                    <p className="label-gold mb-0.5">Email</p>
                    <p className="text-base-body group-hover:text-[var(--color-gold)] transition-colors">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                </a>
              </div>

              {/* Hours */}
              <div className="card-surface p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Clock size={15} className="text-[var(--color-gold)]" />
                  <p className="label-gold">Opening Hours</p>
                </div>
                <ul className="space-y-2">
                  {OPENING_HOURS.map((h) => (
                    <li key={h.day} className="flex justify-between items-center">
                      <span className="text-sm-body">{h.day}</span>
                      <span className="caption text-[var(--text-primary)]">{h.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right — Form */}
            <div className="lg:col-span-3">
              <div className="card-surface p-6 md:p-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map section */}
      <LocationSection />
    </MainLayout>
  );
}
