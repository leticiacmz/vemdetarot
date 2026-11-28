
import Image from "next/image";
import { consultationsSection } from "@/data/content";
import { consultations, pricePlaceholder } from "@/data/consultations";
import { contact } from "@/data/config";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/utils";

export const Consultations = () => {
  return (
    <section
      id="consultas"
      className="relative isolate bg-lilac-light/30 pt-10 pb-12 sm:pt-14 sm:pb-18 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-4 after:pointer-events-none after:bg-gradient-to-b after:from-transparent after:to-[#FAF7FF]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-purple-main text-xs font-body font-medium border border-lavender/60 shadow-soft">
            {consultationsSection.kicker}
          </span>

          <h2 className="font-title text-title-2xl sm:text-title-3xl font-bold text-purple-deep leading-tight mt-4 tracking-tighter">
            {consultationsSection.heading}
          </h2>

          <p className="text-body-base text-slate-700 max-w-2xl mx-auto mt-5 leading-relaxed">
            {consultationsSection.subheading}
          </p>
        </div>

        <div className="space-y-6 sm:space-y-8 max-w-5xl mx-auto">
          {consultations.map((modality) => {
            const whatsappHref = whatsappLink(
              contact.whatsapp,
              modality.whatsappMessage,
            );

            const imageDimensions = modality.image.includes("carta-estrela")
              ? { width: 417, height: 662 }
              : modality.image.includes("carta-forca")
                ? { width: 452, height: 706 }
                : { width: 434, height: 689 };

            return (
              <div
                key={modality.id}
                className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6"
              >
                {/* Independent illustration */}
                <div className="relative w-full sm:w-[28%] sm:flex-shrink-0 h-[170px] sm:h-[300px] flex items-center justify-center">
                  <Image
                    src={modality.image}
                    alt={modality.alt}
                    width={imageDimensions.width}
                    height={imageDimensions.height}
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_16px_28px_rgba(36,17,61,0.16)] illustration-hover"
                  />
                </div>

                {/* Consultation information */}
                <article className="w-full min-w-0 flex-1 rounded-2xl bg-white border border-lilac-light/60 shadow-card p-4 sm:p-6 transition-shadow duration-300 hover:shadow-mystic">
                  <div className="text-center mb-5">
                    <span className="inline-flex text-xs font-body font-medium text-purple-main bg-lilac-light/50 px-3 py-1 rounded-full border border-lavender/50">
                      {modality.tagline}
                    </span>

                    <h3 className="font-title text-title-base sm:text-title-lg font-bold text-purple-deep leading-tight tracking-tighter mt-2">
                      {modality.name}
                    </h3>
                  </div>

                  <div className="text-left">
                    <p className="text-body-sm text-slate-700 leading-relaxed mb-5">
                      {modality.description}
                    </p>

                    {modality.options.length > 0 && (
                      <div className="mb-5">
                        <span className="block text-xs font-body font-semibold text-slate-500 uppercase tracking-wider mb-2">
                          Opções disponíveis
                        </span>

                        <ul className="space-y-1.5">
                          {modality.options.map((option, index) => (
                            <li
                              key={index}
                              className="flex items-center gap-2.5 text-sm font-body leading-relaxed text-slate-700"
                            >
                              <span className="w-2 h-2 rounded-full bg-purple-main shrink-0" />
                              {option}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {modality.highlight && (
                      <div className="mb-5 pl-4 border-l-2 border-purple-main bg-lilac-light/30 p-4 rounded-r-xl">
                        <p className="text-body-sm text-slate-700 leading-relaxed italic">
                          {modality.highlight}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 pt-5 border-t border-lilac-light/50">
                    <p className="font-title text-title-lg sm:text-title-xl font-bold text-purple-deep mb-3">
                      {pricePlaceholder}
                    </p>
                    {modality.id === "tiragem-por-tempo" && (
                      <div className="space-y-1 mt-2">
                        <p className="text-body-xs text-slate-500 font-medium">entre 5 e 7 perguntas*</p>
                        <p className="text-body-xs text-slate-500 font-medium">entre 5 e 10 perguntas*</p>
                        <p className="text-body-xs text-slate-500 font-medium">em torno de 12 a 14 perguntas*</p>
                      </div>
                    )}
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
                </article>
              </div>
            );
          })}
        </div>

        <p className="text-center mt-10 text-xs text-slate-500">
          Os preços não são divulgados publicamente. Consulte os valores pelo
          WhatsApp.
        </p>
      </div>
    </section>
  );
};
