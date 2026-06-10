import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Image            from "next/image";
import { Clock, Phone, MapPin } from "lucide-react";
import { MainLayout }   from "@/components/layout";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SITE_CONFIG, OPENING_HOURS } from "@/constants";
import { ReservationForm } from "./ReservationForm";

export const metadata: Metadata = buildMetadata({
  title:       "Reservation",
  description: "Reserve your table at Savoria. Book online for any occasion — we'll make it unforgettable.",
  path:        "/reservation",
});

export default function ReservationPage() {
  return (
    <MainLayout>
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[340px] overflow-hidden" aria-label="Reservation hero">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=85"
          alt="Savoria dining room"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="hero-overlay" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--bg-base)] to-transparent" />
        <div className="relative h-full flex items-center">
          <div className="container-custom">
            <p className="label-gold mb-3">Reserve Online — Available 24/7</p>
            <h1 className="heading-xl !text-[#F5EFE6]">
              Book Your <span className="text-italic-accent">Table</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="section-pad bg-[var(--bg-base)]" aria-label="Reservation form">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">

            {/* Left — Info panel */}
            <div className="lg:col-span-2 flex flex-col gap-6 lg:sticky lg:top-32">
              <SectionTitle
                eyebrow="Make a Reservation"
                title="We Can't Wait"
                titleAccent="To See You"
                align="left"
              />
              <p className="text-base-body">
                Complete the form and our team will confirm your reservation within
                2 hours. For same-day bookings or parties of 8+, please call us directly.
              </p>

              {/* Contact cards */}
              <div className="flex flex-col gap-4">
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="card-surface p-4 flex items-center gap-4 group hover:border-[var(--color-gold)]"
                >
                  <span className="w-10 h-10 rounded-full bg-[rgba(201,169,110,0.12)] flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-[var(--color-gold)]" />
                  </span>
                  <div>
                    <p className="label-gold mb-0.5">Call for Reservations</p>
                    <p className="text-base-body group-hover:text-[var(--color-gold)] transition-colors">{SITE_CONFIG.phone}</p>
                  </div>
                </a>

                <div className="card-surface p-4 flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-[rgba(201,169,110,0.12)] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={16} className="text-[var(--color-gold)]" />
                  </span>
                  <div>
                    <p className="label-gold mb-0.5">Our Location</p>
                    <p className="text-base-body">{SITE_CONFIG.address}</p>
                  </div>
                </div>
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
                <ReservationForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
