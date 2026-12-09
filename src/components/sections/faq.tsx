"use client";

import { Accordion } from "@/components/ui/accordion";
import { faq } from "@/data/content";
import { SectionWave } from "@/components/ui/section-wave";
import Image from "next/image";

export const FAQ = () => {
  return (
    <section id="faq" className="relative py-12 pb-10 sm:py-14 sm:pb-12 bg-bg-light">
      <Image
        src="/vemdetarot/images/brand/ramo-esquerdo.png"
        alt="Ramo ornamental"
        width={107}
        height={137}
        className="pointer-events-none absolute left-1 top-10 z-0 w-16 opacity-20 sm:left-8 sm:w-20"
      />
      <Image
        src="/vemdetarot/images/brand/sol.png"
        alt="Sol decorativo"
        width={256}
        height={256}
        className="pointer-events-none absolute bottom-10 right-3 z-0 w-16 opacity-20 sm:right-8 sm:w-20"
      />
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <div className="text-center mb-9 sm:mb-11">
          <div className="section-kicker" style={{ color: "#7650A8" }}>
            <span className="section-symbol section-symbol-glow" aria-hidden="true" style={{ color: "#9A72D0" }}>6</span>
            <span>{faq.kicker}</span>
          </div>
        </div>

        <Accordion
          items={faq.items.map((item, index) => ({
            id: `faq-${index}`,
            title: item.q,
            content: item.a,
            contentHtml: index === 2,
          }))}
        />
      </div>
      <SectionWave fill="#24113D" />
    </section>
  );
};
