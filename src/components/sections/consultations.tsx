import Image from "next/image";
import { consultationsSection } from "@/data/content";
import { consultations } from "@/data/consultations";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/utils";

export const Consultations = () => {
  return (
    <section id="consultas" className="bg-lilac-light/30 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-purple-main text-xs font-medium border border-lavender/60 shadow-soft">
            {consultationsSection.kicker}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-purple-deep mt-4 leading-tight">
            {consultationsSection.heading}
          </h2>
          <p className="text-slate-700 max-w-2xl mx-auto mt-6 leading-relaxed">
            {consultationsSection.subheading}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {consultations.map((consultation) => {
            const whatsappHref = whatsappLink(
              "5511999999999",
              consultation.whatsappMessage,
            );
            return (
              <article
                key={consultation.id}
                className="group relative flex flex-col h-full rounded-2xl bg-white border border-lilac-light/60 shadow-card overflow-hidden hover:shadow-mystic transition-all duration-300"
              >
                <div className="h-48 sm:h-56 overflow-hidden relative">
                  <Image
                    src={consultation.image}
                    alt={consultation.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    width={600}
                    height={400}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-purple-deep leading-tight group-hover:text-purple-main transition-colors">
                      {consultation.name}
                    </h3>
                    <span className="text-xs font-medium text-purple-main bg-lilac-light/50 px-2.5 py-1 rounded-full border border-lavender/50">
                      {consultation.duration}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 flex-1">
                    {consultation.description}
                  </p>

                  <div className="mt-auto pt-6 border-t border-lilac-light/50">
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="font-serif text-2xl font-bold text-purple-deep">
                        {consultation.price}
                      </span>
                      <span className="text-sm text-slate-500">
                        {consultation.priceLabel}
                      </span>
                    </div>
                    <ul className="space-y-2 mb-6 text-sm text-slate-600">
                      {consultation.includes.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-main mt-1.5 shrink-0" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Button
                      asChild
                      variant="default"
                      size="sm"
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full"
                    >
                      {consultationsSection.cta}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-center mt-10 text-xs text-slate-500">
          {consultationsSection.note}
        </p>
      </div>
    </section>
  );
};
