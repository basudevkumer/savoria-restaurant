import type { Metadata } from "next";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Award, Leaf, Heart, Globe, ArrowRight } from "lucide-react";
import { MainLayout }    from "@/components/layout";
import { SectionTitle }  from "@/components/ui/SectionTitle";
import { CTASection }    from "@/components/sections/CTASection";
import { TEAM_MEMBERS }  from "@/data";
import { WHY_CHOOSE_US } from "@/constants";

export const metadata: Metadata = buildMetadata({
  title:       "About Us",
  description: "Learn the story behind Savoria — our philosophy, our team, and our relentless pursuit of culinary excellence.",
  path:        "/about",
});

const VALUES = [
  { icon: Leaf,  title: "Sustainability",   desc: "We source responsibly, minimise waste, and support regenerative local farms." },
  { icon: Heart, title: "Hospitality",      desc: "Every guest deserves to feel celebrated — that warmth is non-negotiable for us." },
  { icon: Award, title: "Excellence",       desc: "We hold every plate to the highest standard, every service, every single day." },
  { icon: Globe, title: "Global Curiosity", desc: "We draw inspiration from culinary traditions worldwide, honouring roots while innovating." },
];

export default function AboutPage() {
  return (
    <MainLayout>

      {/* ── PAGE HERO ── */}
      <section className="relative h-[60vh] min-h-[440px] overflow-hidden" aria-label="About hero">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=85"
          alt="Savoria restaurant interior"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="hero-overlay" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg-base)] to-transparent" />
        <div className="relative h-full flex items-center">
          <div className="container-custom">
            <p className="label-gold mb-3">Est. 2019 · Manhattan, New York</p>
            <h1 className="heading-xl !text-[#F5EFE6] max-w-xl">
              Crafted with <span className="text-italic-accent">Passion</span>
            </h1>
          </div>
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="section-pad bg-[var(--bg-base)]" aria-label="Our story">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-6">
              <SectionTitle
                eyebrow="Our Story"
                title="Where It All"
                titleAccent="Began"
                align="left"
              />
              <p className="text-xl-body">
                Savoria was born in 2019 from a single obsession — the belief that a great meal
                should engage every sense, tell a story, and leave a lasting memory.
              </p>
              <p className="text-base-body">
                Executive Chef Marco Bellini spent 25 years working in Rome, Paris, and New York
                before opening Savoria in Manhattan&apos;s Gourmet District. His vision was clear:
                classical foundations, seasonal creativity, and a warmth that makes every guest
                feel like family.
              </p>
              <p className="text-base-body">
                Today, Savoria has served over 50,000 guests, earned 12 industry awards, and
                built a team of 40 passionate professionals who share one purpose — making your
                visit genuinely extraordinary.
              </p>
            </div>
            <div className="relative">
              <div className="img-zoom rounded-2xl overflow-hidden aspect-[4/5]">
                <Image
                  src="https://images.unsplash.com/photo-1481931098730-318b6f776db0?w=800&q=80"
                  alt="Chef Marco Bellini at work"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-40 h-40 rounded-2xl overflow-hidden border-4 border-[var(--bg-base)] shadow-[var(--shadow-lg)] hidden sm:block img-zoom">
                <Image
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80"
                  alt="Plated dish"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-24 h-24 border-r-2 border-t-2 border-[var(--color-gold)] rounded-tr-2xl opacity-60" />
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="section-pad bg-[var(--bg-surface)]" aria-label="Our values">
        <div className="container-custom">
          <SectionTitle
            eyebrow="What We Stand For"
            title="Our Core"
            titleAccent="Values"
            subtitle="Four principles guide every decision we make, every dish we serve."
            className="mb-14"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="card-surface p-7 flex flex-col gap-4 group hover:border-[var(--color-gold)]"
              >
                <span className="w-11 h-11 rounded-full bg-[rgba(201,169,110,0.12)] flex items-center justify-center group-hover:bg-[rgba(201,169,110,0.2)] transition-colors duration-200">
                  <Icon size={20} className="text-[var(--color-gold)]" strokeWidth={1.5} />
                </span>
                <div className="divider-gold-left" />
                <h3 className="heading-sm !text-[1.0625rem]">{title}</h3>
                <p className="text-sm-body">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US (reuse constants) ── */}
      <section className="section-pad bg-[var(--bg-base)]" aria-label="Why choose us">
        <div className="container-custom">
          <SectionTitle
            eyebrow="The Savoria Difference"
            title="Why Guests"
            titleAccent="Return"
            subtitle="Our obsession with detail means every visit surpasses the last."
            className="mb-14"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, i) => (
              <div key={item.id} className="card-surface p-7 flex flex-col gap-4 group hover:border-[var(--color-gold)] relative">
                <span className="absolute top-5 right-5 caption text-[var(--border-strong)] group-hover:text-[var(--color-gold)] transition-colors">0{i + 1}</span>
                <span className="text-4xl">{item.icon}</span>
                <div className="divider-gold-left" />
                <h3 className="heading-sm !text-[1.0625rem]">{item.title}</h3>
                <p className="text-sm-body">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="section-pad bg-[var(--bg-surface)]" aria-label="Our team">
        <div className="container-custom">
          <SectionTitle
            eyebrow="Meet the Team"
            title="The People Behind"
            titleAccent="Savoria"
            subtitle="Decades of combined expertise — united by a love for extraordinary food."
            className="mb-14"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.id} className="card-surface overflow-hidden group">
                <div className="img-zoom relative h-72 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0D0B08]/60 to-transparent" />
                </div>
                <div className="p-6 flex flex-col gap-3">
                  <div>
                    <h3 className="heading-sm !text-[1.125rem]">{member.name}</h3>
                    <p className="label-gold mt-0.5">{member.role}</p>
                  </div>
                  <div className="divider-gold-left" />
                  <p className="text-sm-body">{member.bio}</p>
                  <span className="badge badge-gold self-start mt-1">
                    {member.speciality}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MILESTONES ── */}
      <section className="section-pad bg-[var(--bg-base)]" aria-label="Milestones">
        <div className="container-custom">
          <SectionTitle
            eyebrow="Our Journey"
            title="Key"
            titleAccent="Milestones"
            className="mb-14"
          />
          <div className="relative max-w-2xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-[var(--border-default)]" />
            <div className="flex flex-col gap-8">
              {[
                { year: "2019", event: "Savoria opens its doors in Manhattan's Gourmet District." },
                { year: "2020", event: "Named 'Best New Restaurant' by Gourmet Weekly despite pandemic challenges." },
                { year: "2021", event: "Chef Marco wins the Northeast Culinary Excellence Award." },
                { year: "2022", event: "Private dining room opens — 20-seat intimate experience." },
                { year: "2023", event: "Celebrated 50,000 guests served. Expanded the tasting menu program." },
                { year: "2024", event: "Launched the Savoria Chef's Table — an 8-seat kitchen experience." },
              ].map(({ year, event }) => (
                <div key={year} className="flex items-start gap-6 pl-14 relative">
                  <div className="absolute left-3.5 -translate-x-1/2 w-5 h-5 rounded-full bg-[var(--color-gold)] border-4 border-[var(--bg-base)] shadow-[var(--shadow-gold)] shrink-0" />
                  <div>
                    <p className="label-gold mb-1">{year}</p>
                    <p className="text-base-body">{event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Come Visit Us"
        title="Experience Savoria"
        titleAccent="For Yourself"
        description="The story is best told in person. We'd love to welcome you to our table."
        primaryLabel="Book a Table"
        primaryHref="/reservation"
        secondaryLabel="View Menu"
        secondaryHref="/menu"
      />
    </MainLayout>
  );
}
