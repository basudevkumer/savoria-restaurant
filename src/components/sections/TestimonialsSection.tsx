"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { StarRating } from "@/components/ui/StarRating";
import { TESTIMONIALS } from "@/data";

export function TestimonialsSection() {
  return (
    <section className="section-pad bg-[var(--bg-base)] overflow-hidden" aria-label="Testimonials">
      <div className="container-custom">
        <SectionTitle
          eyebrow="Guest Stories"
          title="What Our"
          titleAccent="Guests Say"
          subtitle="Every visit leaves a story. Here are a few that mean the world to us."
          className="mb-14"
        />

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          loop
          spaceBetween={24}
          breakpoints={{
            0:   { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1200:{ slidesPerView: 3 },
          }}
          className="!pb-12"
        >
          {TESTIMONIALS.map((t) => (
            <SwiperSlide key={t.id} className="h-auto">
              <div className="card-surface h-full flex flex-col gap-5 p-6 lg:p-8">

                {/* Quote icon */}
                <Quote
                  size={32}
                  className="text-[var(--color-gold)] opacity-40 shrink-0"
                  strokeWidth={1.5}
                />

                {/* Stars */}
                <StarRating rating={t.rating} size="md" />

                {/* Review */}
                <p className="text-base-body flex-1 italic">
                  &ldquo;{t.review}&rdquo;
                </p>

                {/* Dish tag */}
                {t.dish && (
                  <p className="caption text-[var(--color-gold)]">
                    Ordered: {t.dish}
                  </p>
                )}

                {/* Divider */}
                <div className="w-full h-px bg-[var(--border-default)]" />

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-[var(--border-default)] shrink-0">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      width={44}
                      height={44}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="heading-sm !text-[0.9375rem]">{t.name}</p>
                    <p className="caption">{t.role}</p>
                  </div>
                  <span className="ml-auto caption text-[var(--text-faint)]">{t.date}</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
