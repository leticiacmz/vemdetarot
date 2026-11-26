import Image from "next/image";
import { consultationsSection } from "@/data/content";
import { consultations } from "@/data/consultations";
import { pricePlaceholder } from "@/data/consultations";
import { contact } from "@/data/config";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/utils";

export const Consultations = () => {
  return (
    <section id="consultas" className="bg-lilac-light/30 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-purple-main text-xs font-medium border border-lavender/60 shadow-soft">
            {consultationsSection.kicker}
          </span>
          <h2 className="font-display text-display-2xl sm:text-display-3xl font-semibold text-purple-deep leading-tight mt-4 tracking-tighter">
            {consultationsSection.heading}
          </h2>
          <p className="text-slate-700 max-w-2xl mx-auto mt-6 leading-relaxed">
            {consultationsSection.subheading}
          </p>
        </div>

        {/* Vertical stack of three modality boxes */}
        <div className="space-y-5 sm:space-y-6 max-w-4xl mx-auto">
          {consultations.map((modality) => {
            const whatsappHref = whatsappLink(
              contact.whatsapp,
              modality.whatsappMessage,
            );
            return (
              <article
                key={modality.id}
                className="relative flex flex-col sm:flex-row rounded-xl bg-white border border-lilac-light/60 shadow-card overflow-hidden transition-all duration-300 hover:shadow-mystic"
              >
                {/* Card image area — left side on desktop, floating image */}
                <div className="sm:w-[30%] flex-shrink-0 relative overflow-hidden bg-transparent">
                  <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6">
                    <Image
                      src={modality.image}
                      alt={modality.alt}
                      className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500 drop-shadow-[0_8px_16px_rgba(36,17,61,0.15)]"
                      loading="lazy"
                      width={
                        modality.image.includes("carta-estrela")
                          ? 417
                          : modality.image.includes("carta-forca")
                            ? 452
                            : 434
                      }
                      height={
                        modality.image.includes("carta-estrela")
                          ? 662
                          : modality.image.includes("carta-forca")
                            ? 706
                            : 689
                      }
                    />
                  </div>
                </div>

                {/* Card content area — right side on desktop, right-aligned content */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 text-right sm:text-left">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-purple-main bg-lilac-light/50 px-2.5 py-1 rounded-full border border-lavender/50">
                        {modality.tagline}
                      </span>
                      <h3 className="font-display text-display-base sm:text-display-lg font-semibold text-purple-deep leading-tight tracking-tighter mt-1.5">
                        {modality.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
                    {modality.description}
                  </p>

                  {/* Options list */}
                  {modality.options.length > 0 && (
                    <div className="mb-4">
                      <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        Opções disponíveis
                      </span>
                      <ul className="space-y-1.5">
                        {modality.options.map((option, i) => (
                          <li key={i} className="flex items-center gap-2.5 text-sm text-slate-700 leading-relaxed">
                            <span className="w-2 h-2 rounded-full bg-purple-main shrink-0" />
                            {option}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Highlight */}
                  {modality.highlight && (
                    <div className="mb-4 pl-4 border-l-2 border-purple-main bg-lilac-light/30 p-3.5 rounded-r-xl">
                      <p className="text-sm text-slate-700 leading-relaxed italic">
                        {modality.highlight}
                      </p>
                    </div>
                  )}

                  <div className="mt-auto pt-4 border-t border-lilac-light/50">
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="font-serif text-xl font-bold text-purple-deep">
                        {pricePlaceholder}
                      </span>
                    </div>
                    <Button
                      asChild
                      variant="default"
                      size="sm"
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto"
                    >
                      Conversar pelo WhatsApp
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-center mt-10 text-xs text-slate-500">
          Os preços não são divulgados publicamente. Consulte os valores pelo WhatsApp.
        </p>
      </div>
    </section>
  );
};
