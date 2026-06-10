"use client";

import { useEffect, useRef } from "react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { WHY_CHOOSE_US } from "@/constants";
import { staggerCards, fadeUp } from "@/animations/gsap";
import { cn } from "@/utils";

export function WhyChooseUsSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const gridRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const anims: Array<gsap.core.Tween | gsap.core.Timeline> = [];

    if (titleRef.current) {
      anims.push(fadeUp(titleRef.current, { trigger: titleRef.current }));
    }
    if (gridRef.current) {
      anims.push(
        staggerCards(Array.from(gridRef.current.children), {
          trigger: gridRef.current,
          stagger: 0.12,
        })
      );
    }
    return () => anims.forEach((a) => a.kill());
  }, []);

  return (
    <section className="section-pad bg-[var(--bg-base)]" aria-label="Why choose us">
      <div className="container-custom">
        <div ref={titleRef}>
          <SectionTitle
            eyebrow="Why Savoria"
            title="More Than a Meal,"
            titleAccent="An Experience"
            subtitle="We've built every detail of Savoria around one goal — making your visit truly exceptional."
            className="mb-16"
          />
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {WHY_CHOOSE_US.map((item, i) => (
            <div
              key={item.id}
              className={cn(
                "group relative flex flex-col gap-5 p-8 rounded-2xl",
                "border border-[var(--border-default)] bg-[var(--bg-surface)]",
                "hover:border-[var(--color-gold)] hover:shadow-[var(--shadow-md)]",
                "transition-all duration-300"
              )}
            >
              <span className="absolute top-6 right-6 caption text-[var(--border-strong)] group-hover:text-[var(--color-gold)] transition-colors duration-300">
                0{i + 1}
              </span>
              <span className="text-4xl leading-none select-none" role="img" aria-label={item.title}>
                {item.icon}
              </span>
              <div className="divider-gold-left group-hover:w-16 transition-all duration-300" />
              <h3 className="heading-sm !text-[1.125rem]">{item.title}</h3>
              <p className="text-base-body">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
