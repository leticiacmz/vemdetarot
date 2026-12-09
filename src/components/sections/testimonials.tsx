"use client";

import Image from "next/image";
import { testimonials } from "@/data/content";
import { SectionWave } from "@/components/ui/section-wave";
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
    <section id="depoimentos" className="relative py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-9 sm:mb-11">
          <div className="section-kicker" style={{ color: "#7650A8" }}>
            <span className="section-symbol section-symbol-glow" aria-hidden="true" style={{ color: "#9A72D0" }}>6</span>
            <span>{testimonials.kicker}</span>
          </div>
          <h2 className="consultation-section-heading font-title text-title-xl sm:text-title-2xl text-purple-deep leading-tight mt-4">
            {testimonials.heading}
            <span
              className="text-purple-deep"
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontWeight: 400,
                fontSize: "1.2em",
                lineHeight: 1,
                display: "inline-block",
                verticalAlign: "-0.04em",
              }}
            >
              ?
            </span>
          </h2>
        </div>

        <Carousel
          aria-label="Depoimentos"
          opts={{
            align: "start",
            loop: true,
            slidesToScroll: 1,
            breakpoints: {
              "(min-width: 640px)": { slidesToScroll: 2 },
              "(min-width: 1024px)": { slidesToScroll: 2 },
            },
          }}
        >
          <CarouselContent>
            {testimonialImages.map((src, index) => (
              <CarouselItem
                key={src}
                className="basis-full sm:basis-1/2 lg:basis-1/2"
              >
                <div className="relative h-[250px] sm:h-[285px] lg:h-[320px]">
                  <Image
                    src={src}
                    alt={`Depoimento ${String(index + 1).padStart(2, "0")}`}
                    fill
                    sizes="(max-width: 639px) 100vw, 50vw"
                    className="object-contain cursor-zoom-in"
                    data-lightbox-src={src}
                    data-lightbox-alt={`Depoimento ${String(index + 1).padStart(2, "0")}`}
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
      <SectionWave fill="#F1E8FC" />
    </section>
  );
};
