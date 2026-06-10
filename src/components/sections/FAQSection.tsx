import { SectionTitle } from "@/components/ui/SectionTitle";
import { Accordion } from "@/components/ui/Accordion";
import { FAQ_ITEMS } from "@/data";

export function FAQSection() {
  return (
    <section className="section-pad bg-[var(--bg-surface)]" aria-label="Frequently asked questions">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">

          {/* Left sticky title */}
          <div className="lg:col-span-2 lg:sticky lg:top-32">
            <SectionTitle
              eyebrow="FAQ"
              title="Have a"
              titleAccent="Question?"
              subtitle="Everything you need to know before your visit. Can't find your answer? Call us directly."
              align="left"
            />
            <a
              href="tel:+15552345678"
              className="btn btn-gold mt-8 self-start inline-flex"
            >
              Call Us Now
            </a>
          </div>

          {/* Right accordion */}
          <div className="lg:col-span-3">
            <Accordion items={FAQ_ITEMS} allowMultiple={false} />
          </div>
        </div>
      </div>
    </section>
  );
}
