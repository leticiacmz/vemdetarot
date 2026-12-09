import Image from "next/image";
import { Phone } from "lucide-react";
import { consultationsSection } from "@/data/content";
import { consultations, pricePlaceholder } from "@/data/consultations";
import { contact } from "@/data/config";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/utils";
import { SectionWave } from "@/components/ui/section-wave";

export const Consultations = () => {
  return (
    <section
      id="consultas"
      className="consultations-section relative isolate bg-[#F5EFFE] pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      <Image
        src="/vemdetarot/images/brand/ramo-direito.png"
        alt=""
        aria-hidden="true"
        width={108}
        height={137}
        className="pointer-events-none absolute right-2 top-4 z-0 w-16 opacity-20 sm:right-8 sm:w-20"
      />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-9 sm:mb-11">
          <div className="section-kicker">
            <span className="section-symbol section-symbol-glow" aria-hidden="true" style={{ color: "#9A72D0" }}>6</span>
            <span>{consultationsSection.kicker}</span>
          </div>

          <h2 className="consultation-section-heading font-title text-title-xl sm:text-title-2xl text-purple-deep leading-tight mt-4">
            {consultationsSection.heading}
          </h2>

          <p className="text-body-base text-slate-700 max-w-2xl mx-auto mt-5 leading-relaxed">
            {consultationsSection.subheading}
          </p>
        </div>

        <div className="space-y-5 sm:space-y-6 max-w-4xl mx-auto">
          {consultations.map((modality, index) => {
            const whatsappHref = whatsappLink(contact.whatsapp, modality.whatsappMessage);

            return (
              <article
                key={modality.id}
                className="consultation-card consultation-card-layout relative isolate grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-stretch gap-3 sm:gap-6 rounded-2xl border border-lilac-light/70 bg-white/95 p-4 sm:p-6"
              >
                <Image
                  src="/vemdetarot/images/brand/estrelas-simbolos.png"
                  alt=""
                  aria-hidden="true"
                  width={80}
                  height={300}
                  className={`consultation-card-stars pointer-events-none absolute z-0 w-10 sm:w-12 ${index % 2 === 0 ? "right-3 top-5" : "left-3 bottom-5"}`}
                />
                <Image
                  src="/vemdetarot/images/brand/ramo-esquerdo.png"
                  alt=""
                  aria-hidden="true"
                  width={108}
                  height={137}
                  className={`consultation-card-branch pointer-events-none absolute z-0 w-16 sm:w-20 ${index % 2 === 0 ? "left-2 bottom-2" : "right-2 top-2"}`}
                />

                <div className="consultation-art-frame relative z-10 flex min-h-[190px] items-center justify-center sm:min-h-[270px] sm:px-2">
                  <Image
                    src={modality.image}
                    alt={modality.alt}
                    width={500}
                    height={800}
                    loading="lazy"
                    className="consultation-card-art h-[190px] w-auto max-w-full object-contain sm:h-[260px]"
                  />
                </div>

                <div className="relative z-10 flex min-w-0 flex-col justify-center py-1 sm:py-2">
                  <header className="consultation-card-header relative mb-3 sm:mb-4">
                    <div className="consultation-card-tagline relative flex items-center justify-between text-sm font-body font-semibold text-purple-main sm:text-[0.95rem]">
                      <span>{modality.tagline}</span>
                      <span className="consultation-card-symbol ml-4 shrink-0" aria-hidden="true">
                        5
                      </span>
                    </div>

                    <h3 className="mt-4 text-left font-title text-title-base leading-[1.25] text-purple-deep sm:text-title-lg">
                      {modality.name}
                    </h3>
                  </header>

                  <p className="consultation-description mt-2 mb-4 text-[0.875rem] leading-[1.75] text-slate-700 sm:text-[0.9rem]">
                    {modality.description}
                  </p>

                  {modality.id === "tiragens-fixas" && (
                    <p className="mb-4 text-[0.875rem] leading-[1.75] text-slate-700">
                      Confira no nosso&nbsp;
                      <a
                        href="https://wa.me/c/554187393433"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-purple-main hover:text-purple-deep transition-colors"
                        style={{ color: "#7650A8" }}
                      >
                        catálogo
                      </a>{" "}
                      as opções de tiragens fixas disponíveis.
                    </p>
                  )}

                  {modality.options.length > 0 && (
                    <div className="mb-4">
                      <span className="mb-2 block text-xs font-body font-semibold uppercase tracking-wider text-purple-main">
                        Opções disponíveis
                      </span>
                      <ul className="space-y-2">
                        {modality.options.map((option, optionIndex) => (
                          <li key={optionIndex} className="flex items-center gap-2.5 text-sm font-body leading-relaxed text-slate-700">
                            <span className="consultation-option-spark" aria-hidden="true">✦</span>
                            <span>{option}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {modality.highlight && (
                    <div className="consultation-highlight mb-3 rounded-r-xl border-l-2 border-lavender bg-lilac-light/25 px-4 py-3">
                      <p className="text-[0.82rem] leading-relaxed italic text-slate-700">
                        {modality.highlight}
                      </p>
                    </div>
                  )}

                  <div className="mt-2 border-t border-lilac-light/70 pt-4">
                    {modality.id === "tiragens-fixas" && (
                      <p className="mb-3 font-title text-title-xs text-purple-deep">
                        {pricePlaceholder}
                      </p>
                    )}
                    <p className="mb-3 text-[0.68rem] leading-relaxed text-slate-500">
                      Pagamento pode ser feito por Pix, PayPal ou cartão de crédito, com acréscimo da taxa da administradora.
                    </p>
                    <Button
                      asChild
                      variant="gold"
                      size="sm"
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto"
                      shimmer
                    >
                      <Phone className="mr-1 h-4 w-4 fill-current" aria-hidden="true" />
                      Agende sua consulta
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <SectionWave fill="#FFFFFF" />
    </section>
  );
};
