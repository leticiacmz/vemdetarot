import Image from "next/image";
import { consultationsSection } from "@/data/content";
import { consultations } from "@/data/consultations";
import { pricePlaceholder } from "@/data/consultations";
import { contact } from "@/data/config";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/utils";

export const Consultations = () => {
  return (
    <section id="consultas" className="bg-lilac-light/30 py-14 sm:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14 sm:mb-18">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-purple-main text-xs font-body font-medium border border-lavender/60 shadow-soft">
            {consultationsSection.kicker}
          </span>
          <h2 className="font-title text-title-2xl sm:text-title-3xl font-bold text-purple-deep leading-tight mt-4 tracking-tighter">
            {consultationsSection.heading}
          </h2>
          <p className="text-body-base text-slate-700 max-w-2xl mx-auto mt-6 leading-relaxed">
            {consultationsSection.subheading}
          </p>
        </div>

        {/* Vertical stack of three modality boxes */}
        <div className="space-y-6 sm:space-y-8 max-w-5xl mx-auto">
          {consultations.map((modality) => {
            const whatsappHref = whatsappLink(
              contact.whatsapp,
              modality.whatsappMessage,
            );
            return (
              <article
                key={modality.id}
                className="relative flex flex-col sm:flex-row rounded-2xl bg-white border border-lilac-light/60 shadow-card overflow-hidden transition-all duration-300 hover:shadow-mystic"
              >
                {/* Card content area — right side on desktop */}
                <div className="p-6 sm:p-8 flex flex-col flex-1 text-right sm:text-left order-2 sm:order-2">
                  <div className="flex items-end justify-between gap-2 mb-3 sm:items-start sm:justify-start">
                    <div className="flex flex-col">
                      <span className="text-xs font-body font-medium text-purple-main bg-lilac-light/50 px-2.5 py-1 rounded-full border border-lavender/50">
                        {modality.tagline}
                      </span>
                      <h3 className="font-title text-title-base sm:text-title-lg font-bold text-purple-deep leading-tight tracking-tighter mt-1.5">
                        {modality.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-body-sm text-slate-700 leading-relaxed mb-6">
                    {modality.description}
                  </p>

                  {/* Options list */}
                  {modality.options.length > 0 && (
                    <div className="mb-6">
                      <span className="block text-xs font-body font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        Opções disponíveis
                      </span>
                      <ul className="space-y-1.5">
                        {modality.options.map((option, i) => (
                          <li key={i} className="flex items-center gap-2.5 text-sm font-body leading-relaxed">
                            <span className="w-2 h-2 rounded-full bg-purple-main shrink-0" />
                            {option}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Highlight */}
                  {modality.highlight && (
                    <div className="mb-6 pl-4 border-l-2 border-purple-main bg-lilac-light/30 p-4 rounded-r-xl">
                      <p className="text-body-sm text-slate-700 leading-relaxed italic">
                        {modality.highlight}
                      </p>
                    </div>
                  )}

                  <div className="mt-auto pt-6 border-t border-lilac-light/50">
                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="font-title text-title-xl font-bold text-purple-deep">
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

                {/* Card image area — left side on desktop, floating illustration */}
                <div className="sm:w-[35%] flex-shrink-0 relative overflow-hidden bg-transparent order-1 sm:order-1">
                  <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8">
                    <Image
                      src={modality.image}
                      alt={modality.alt}
                      className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500 drop-shadow-[0_16px_32px_rgba(36,17,61,0.15)] illustration-hover"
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
                      style={{
                        maskImage:
                          "linear-gradient(to bottom, black 60%, transparent 100%)",
                      }}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-center mt-12 text-xs text-slate-500">
          Os preços não são divulgados publicamente. Consulte os valores pelo WhatsApp.
        </p>
      </div>
    </section>
  );
};
