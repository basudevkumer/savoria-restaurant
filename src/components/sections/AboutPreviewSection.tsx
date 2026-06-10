"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Users, Clock } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { counterUp, slideInLeft, slideInRight } from "@/animations/gsap";

const STATS = [
  { icon: Award, value: 12,  suffix: "+",  label: "Awards Won"       },
  { icon: Users, value: 50,  suffix: "K+", label: "Happy Guests"     },
  { icon: Clock, value: 5,   suffix: "+",  label: "Years of Mastery" },
];

export function AboutPreviewSection() {
  const leftRef  = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const stat0Ref = useRef<HTMLParagraphElement>(null);
  const stat1Ref = useRef<HTMLParagraphElement>(null);
  const stat2Ref = useRef<HTMLParagraphElement>(null);
  const statsBlockRef = useRef<HTMLDivElement>(null);

  const statRefs = [stat0Ref, stat1Ref, stat2Ref];

  useEffect(() => {
    const anims: Array<gsap.core.Tween | gsap.core.Timeline> = [];

    if (leftRef.current)  anims.push(slideInLeft(leftRef.current,   { trigger: leftRef.current }));
    if (rightRef.current) anims.push(slideInRight(rightRef.current, { trigger: rightRef.current }));

    STATS.forEach(({ value, suffix }, i) => {
      const el = statRefs[i].current;
      if (el && statsBlockRef.current) {
        anims.push(
          counterUp(el, value, {
            trigger: statsBlockRef.current,
            suffix,
          })
        );
      }
    });

    return () => anims.forEach((a) => a.kill());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="section-pad bg-[var(--bg-surface)] overflow-hidden" aria-label="About preview">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Image collage */}
          <div ref={rightRef} className="relative order-2 lg:order-1">
            <div className="img-zoom rounded-2xl overflow-hidden aspect-[4/5] w-full max-w-md mx-auto lg:mx-0">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                alt="Restaurant interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="img-zoom absolute -bottom-6 -right-4 lg:-right-8 w-44 h-44 rounded-2xl overflow-hidden border-4 border-[var(--bg-surface)] shadow-[var(--shadow-lg)] hidden sm:block">
              <Image
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80"
                alt="Executive chef"
                fill
                sizes="176px"
                className="object-cover"
              />
            </div>
            <div className="absolute -top-6 -left-6 w-24 h-24 border-l-2 border-t-2 border-[var(--color-gold)] rounded-tl-2xl opacity-60" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-r-2 border-b-2 border-[var(--color-gold)] rounded-br-2xl opacity-60 hidden sm:block" />
          </div>

          {/* Text */}
          <div ref={leftRef} className="flex flex-col gap-6 order-1 lg:order-2">
            <SectionTitle
              eyebrow="Our Story"
              title="Passion on Every"
              titleAccent="Plate"
              align="left"
            />
            <p className="text-xl-body">
              Founded in 2019 by Executive Chef Marco Bellini, Savoria was born from a singular vision — to create a space where extraordinary ingredients meet masterful technique, and every guest feels genuinely celebrated.
            </p>
            <p className="text-base-body">
              From our daily market visits to our in-house dry-aging program, every detail reflects our obsession with quality. Fine dining should feel warm, not formal — indulgent, not intimidating.
            </p>

            {/* Animated counters */}
            <div ref={statsBlockRef} className="grid grid-cols-3 gap-4 py-6 border-y border-[var(--border-default)]">
              {STATS.map(({ icon: Icon, label }, i) => (
                <div key={label} className="text-center">
                  <Icon size={20} className="text-[var(--color-gold)] mx-auto mb-2" strokeWidth={1.5} />
                  <p ref={statRefs[i]} className="heading-md !text-[2rem]">0</p>
                  <p className="caption">{label}</p>
                </div>
              ))}
            </div>

            <Link href="/about" className="btn btn-outline self-start">
              Our Full Story <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
