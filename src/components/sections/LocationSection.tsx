import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SITE_CONFIG, OPENING_HOURS } from "@/constants";

export function LocationSection() {
  return (
    <section className="section-pad bg-[var(--bg-surface)]" aria-label="Location and contact">
      <div className="container-custom">
        <SectionTitle
          eyebrow="Find Us"
          title="Visit Our"
          titleAccent="Restaurant"
          subtitle="We'd love to welcome you. Find us in the heart of Manhattan."
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">

          {/* Map */}
          <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-[var(--border-default)] shadow-[var(--shadow-md)] min-h-[380px]">
            <iframe
              src={SITE_CONFIG.mapEmbed}
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Savoria Restaurant location on Google Maps"
              className="w-full h-full min-h-[380px] grayscale hover:grayscale-0 transition-all duration-500"
              aria-label="Interactive map showing restaurant location"
            />
          </div>

          {/* Info panel */}
          <div className="lg:col-span-2 flex flex-col gap-5">

            {/* Address + Directions */}
            <div className="card-surface p-6 flex-1">
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-full bg-[rgba(201,169,110,0.12)] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={18} className="text-[var(--color-gold)]" />
                </span>
                <div>
                  <p className="label-gold mb-1">Address</p>
                  <p className="text-base-body mb-4">{SITE_CONFIG.address}</p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(SITE_CONFIG.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm inline-flex"
                    aria-label="Get directions on Google Maps"
                  >
                    <Navigation size={14} />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Phone + Email */}
            <div className="card-surface p-6">
              <div className="space-y-4">
                <a href={`tel:${SITE_CONFIG.phone}`} className="flex items-center gap-4 group">
                  <span className="w-10 h-10 rounded-full bg-[rgba(201,169,110,0.12)] flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-[var(--color-gold)]" />
                  </span>
                  <div>
                    <p className="label-gold mb-0.5">Call Us</p>
                    <p className="text-base-body group-hover:text-[var(--color-gold)] transition-colors">
                      {SITE_CONFIG.phone}
                    </p>
                  </div>
                </a>
                <div className="w-full h-px bg-[var(--border-default)]" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-4 group">
                  <span className="w-10 h-10 rounded-full bg-[rgba(201,169,110,0.12)] flex items-center justify-center shrink-0">
                    <Mail size={16} className="text-[var(--color-gold)]" />
                  </span>
                  <div>
                    <p className="label-gold mb-0.5">Email Us</p>
                    <p className="text-base-body group-hover:text-[var(--color-gold)] transition-colors">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="card-surface p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={15} className="text-[var(--color-gold)]" />
                <p className="label-gold">Opening Hours</p>
              </div>
              <ul className="space-y-2">
                {OPENING_HOURS.map((h) => (
                  <li key={h.day} className="flex items-center justify-between">
                    <span className="text-sm-body">{h.day}</span>
                    <span className="text-sm-body text-[var(--text-primary)] tabular-nums">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
