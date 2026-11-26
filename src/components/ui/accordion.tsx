"use client";

import * as React from "react";

export interface AccordionProps {
  items: ReadonlyArray<{
    id: string;
    title: string;
    content: string;
    contentHtml?: boolean;
  }>;
}

export const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [open, setOpen] = React.useState<string | null>(null);

  const isOpen = (id: string) => open === id;

  const toggle = (id: string) => {
    setOpen((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3" role="aria-multiselectable">
      {items.map((item) => {
        const expanded = isOpen(item.id);
        return (
          <div
            key={item.id}
            className="border border-lilac-light rounded-xl bg-white/60 overflow-hidden shadow-card"
          >
            <button
              onClick={() => toggle(item.id)}
              aria-expanded={expanded}
              aria-controls={`faq-panel-${item.id}`}
              id={`faq-heading-${item.id}`}
              className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-lilac-light/50 focus-visible:outline-purple-main"
            >
              <h3
                id={`faq-title-${item.id}`}
                className="font-celestial text-celestial-base font-normal text-purple-deep leading-snug tracking-tighter"
              >
                {item.title}
              </h3>
              <span
                aria-hidden="true"
                className={`w-6 h-6 shrink-0 transition-transform duration-300 ease-in-out ${
                  expanded ? "rotate-180" : ""
                } text-purple-main`}
              >
                +
              </span>
            </button>
            <div
              id={`faq-panel-${item.id}`}
              role="region"
              aria-labelledby={`faq-heading-${item.id} faq-title-${item.id}`}
              hidden={!expanded}
              className="border-t border-lilac-light/50 px-6 pb-4 pt-2"
            >
              <p
                className="text-slate-700 leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: item.contentHtml ? item.content : item.content.replace(/\n/g, "<br />"),
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
