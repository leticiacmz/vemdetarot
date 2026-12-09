import Image from "next/image";
import Link from "next/link";
import { Phone, ExternalLink } from "lucide-react";
import { instagramExplainer } from "@/data/content";
import { socialLinks } from "@/data/config";
import { SectionWave } from "@/components/ui/section-wave";

export const Experiencias = () => {
  return (
    <section
      id="experiencias"
      className="experiencias-section relative isolate overflow-hidden py-10 pb-14 sm:py-14 sm:pb-16 bg-[#F1E8FC]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-12 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-violet/15 blur-[85px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-gold-soft/10 blur-[90px]" />
      <Image src="/vemdetarot/images/brand/ramo-direito.png" alt="" width={108} height={137} className="pointer-events-none absolute -left-2 bottom-2 z-0 w-28 opacity-[0.13] sm:left-8 sm:w-36" />
      <Image src="/vemdetarot/images/brand/sol.png" alt="" width={256} height={256} className="pointer-events-none absolute -right-5 top-0 z-0 w-24 opacity-[0.12] sm:right-8 sm:w-32" />
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <div className="relative rounded-2xl overflow-hidden shadow-[0_18px_48px_-24px_rgba(36,17,61,0.28)] bg-gradient-to-br from-white via-[#F9F4FF] to-[#E9DDFB]">
          {/* Decorative element */}
          <Image
            src="/vemdetarot/images/brand/carta-temperanca.png"
            alt="Elemento decorativo carta Temperança"
            className="pointer-events-none absolute -right-2 -top-5 w-24 h-36 opacity-[0.13] blur-[0.3px]"
            width={425}
            height={669}
            style={{ objectFit: "contain" }}
          />
          <Image
            src="/vemdetarot/images/brand/sol.png"
            alt="Elemento solar decorativo"
            className="pointer-events-none absolute -left-3 -bottom-3 w-16 h-16 opacity-[0.22]"
            width={256}
            height={256}
            style={{ objectFit: "contain" }}
          />

          <div className="relative z-10 p-6 sm:p-9 text-center">
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="consultation-section-heading font-title text-title-sm sm:text-title-base text-purple-deep leading-snug max-w-5xl mx-auto whitespace-nowrap sm:whitespace-normal">
                Quer entender melhor como funciona uma consulta comigo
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
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link
                href={instagramExplainer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-body font-medium text-purple-main bg-transparent border border-purple-main rounded-full hover:bg-purple-main hover:text-white transition-colors focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2 relative overflow-hidden isolation-isolate after:content-[''] after:absolute after:top-[-60%] after:left-[-45%] after:w-[34%] after:h-[220%] after:rotate-24 after:-translate-x-[180%] after:bg-gradient-to-r after:from-transparent after:via-white/20 after:to-transparent after:transition-transform after:duration-520 hover:after:translate-x-[520%]"
              >
                Conheça melhor meu atendimento
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <a
                href={socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-body font-medium text-purple-deep bg-gold-soft border border-gold-soft rounded-full hover:bg-gold-soft/90 hover:text-purple-deep transition-colors focus-visible:outline-gold-soft focus-visible:outline-2 focus-visible:outline-offset-2 relative overflow-hidden isolation-isolate after:content-[''] after:absolute after:top-[-60%] after:left-[-45%] after:w-[34%] after:h-[220%] after:rotate-24 after:-translate-x-[180%] after:bg-gradient-to-r after:from-transparent after:via-white/30 after:to-transparent after:transition-transform after:duration-520 hover:after:translate-x-[520%]"
              >
                <Phone className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                Falar pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
      <SectionWave fill="#FAF7FF" />
    </section>
  );
};
