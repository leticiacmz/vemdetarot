"use client";

import { Accordion } from "@/components/ui/accordion";
import { faq } from "@/data/content";

export const FAQ = () => {
  return (
    <section id="faq" className="py-12 sm:py-16 bg-bg-light">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-purple-main text-xs font-body font-medium border border-lavender/60 shadow-soft">
            {faq.kicker}
          </span>
          <h2 className="font-title text-title-2xl sm:text-title-3xl font-extrabold text-purple-deep leading-tight mt-4 tracking-tighter">
            {faq.heading}
          </h2>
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
    </section>
  );
};
