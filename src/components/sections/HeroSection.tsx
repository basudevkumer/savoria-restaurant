"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, ChevronDown } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import { HERO_SLIDES } from "@/data";

export function HeroSection() {
  return (
    <section className="relative w-full h-[100svh] min-h-[600px] overflow-hidden" aria-label="Hero">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="w-full h-full"
      >
        {HERO_SLIDES.map((slide) => (
          <SwiperSlide key={slide.id} className="relative w-full h-full">
            {/* BG Image */}
            <div className="absolute inset-0">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <div className="hero-overlay" />
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg-base)] to-transparent" />
            </div>

            {/* Content */}
            <div className="relative h-full flex items-center">
              <div className="container-custom pb-20">
                <div className="max-w-2xl">
                  {slide.badge && (
                    <span className="badge badge-gold mb-6 inline-flex anim-fade-up">
                      {slide.badge}
                    </span>
                  )}
                  <h1 className="heading-display !text-[#F5EFE6] anim-fade-up delay-100">
                    {slide.title}
                    <br />
                    <span className="text-italic-accent !text-[var(--color-gold)]">
                      {slide.subtitle}
                    </span>
                  </h1>
                  <p className="text-xl-body !text-[#C8B99A] mt-6 mb-10 max-w-lg anim-fade-up delay-200">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 anim-fade-up delay-300">
                    <Link href={slide.ctaLink} className="btn btn-gold btn-lg">
                      <CalendarDays size={17} />
                      {slide.ctaText}
                    </Link>
                    <Link href="/menu" className="btn btn-outline btn-lg !border-[rgba(255,255,255,0.3)] !text-[#F5EFE6] hover:!border-[var(--color-gold)] hover:!text-[var(--color-gold)]">
                      View Menu <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Scroll indicator */}
      <button
        onClick={() => window.scrollBy({ top: window.innerHeight, behavior: "smooth" })}
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 group cursor-pointer"
      >
        <span className="caption !text-[#8A7A66] group-hover:!text-[var(--color-gold)] transition-colors">Scroll</span>
        <ChevronDown size={20} className="text-[#8A7A66] group-hover:text-[var(--color-gold)] animate-bounce transition-colors" />
      </button>
    </section>
  );
}
