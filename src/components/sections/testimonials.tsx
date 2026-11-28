"use client";

import Image from "next/image";
import { testimonials } from "@/data/content";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonialImages = [
  "/images/testimonials/01.jpeg",
  "/images/testimonials/02.jpeg",
  "/images/testimonials/03.jpeg",
  "/images/testimonials/04.jpeg",
  "/images/testimonials/05.jpeg",
  "/images/testimonials/06.jpeg",
  "/images/testimonials/07.jpeg",
  "/images/testimonials/08.jpeg",
  "/images/testimonials/09.jpeg",
  "/images/testimonials/10.jpeg",
  "/images/testimonials/11.jpeg",
  "/images/testimonials/12.jpeg",
];

export const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 sm:mb-16 max-w-xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lilac-light text-purple-main text-xs font-body font-medium border border-lavender/50">
            {testimonials.kicker}
          </span>
          <h2 className="font-title text-title-2xl sm:text-title-3xl font-bold text-purple-deep leading-tight tracking-tighter mt-4">
            {testimonials.heading}
          </h2>
          <p className="text-body-base text-slate-600 leading-relaxed mt-4">
            {testimonials.note}
          </p>
        </div>

        <Carousel
          aria-label="Depoimentos"
          opts={{
            align: "start",
            loop: true,
            slidesToScroll: 1,
            breakpoints: {
              "(min-width: 640px)": { slidesToScroll: 2 },
              "(min-width: 1024px)": { slidesToScroll: 3 },
            },
          }}
        >
          <CarouselContent>
            {testimonialImages.map((src, index) => (
              <CarouselItem
                key={src}
                className="basis-full sm:basis-1/2 lg:basis-1/2"
              >
                <div className="relative h-[360px] sm:h-[400px] lg:h-[440px]">
                  <Image
                    src={src}
                    alt={`Depoimento ${String(index + 1).padStart(2, "0")}`}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-contain"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="mt-8 flex items-center justify-center gap-3">
            <CarouselPrevious className="relative top-auto left-auto translate-y-0" />
            <CarouselNext className="relative top-auto left-auto translate-y-0" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};
