"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FoodCard } from "@/components/ui/FoodCard";
import { getFeaturedItems } from "@/data";

export function FeaturedDishesSection() {
  const featured = getFeaturedItems();

  return (
    <section className="section-pad bg-[var(--bg-base)]" aria-label="Featured dishes">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionTitle
            eyebrow="Chef's Selection"
            title="Featured"
            titleAccent="Dishes"
            align="left"
            className="md:max-w-lg"
          />
          <Link href="/menu" className="btn btn-outline btn-sm shrink-0">
            Full Menu <ArrowRight size={14} />
          </Link>
        </div>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          navigation
          loop
          spaceBetween={24}
          breakpoints={{
            0:    { slidesPerView: 1 },
            640:  { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          className="!pb-12"
        >
          {featured.map((item) => (
            <SwiperSlide key={item.id}>
              <FoodCard item={item} variant="featured" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
