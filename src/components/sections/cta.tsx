import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { cta } from "@/data/content";
import { contact } from "@/data/config";
import { whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SectionWave } from "@/components/ui/section-wave";

const whatsappHref = whatsappLink(
  contact.whatsapp,
  "Olá! Vi o site Vem de Tarot e gostaria de agendar uma consulta pelo WhatsApp.",
);

export const CTA = () => {
  return (
    <section className="cta-section relative isolate overflow-hidden py-12 sm:py-14">
{/* Decorative gradient background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-[#24113D]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(137,85,216,0.16)_0%,rgba(215,184,117,0.05)_34%,transparent_58%)]" />
      </div>
      <div className="section-fireflies" aria-hidden="true">{Array.from({ length: 14 }, (_, index) => <span key={index} />)}</div>

      {/* Decorative brand elements */}
      <ImageBrandElements />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-9 sm:mb-11">
          <div className="consultation-section-kicker" style={{ color: "#D7B875" }}>
            <span className="consultation-section-symbol" aria-hidden="true" style={{ color: "#D7B875" }}>6</span>
            <span>{cta.kicker}</span>
          </div>
          <h2 className="consultation-section-heading font-title text-title-xl sm:text-title-2xl text-white leading-tight mt-4">
            {cta.heading}
          </h2>
          <p className="text-body-base text-lilac-light leading-relaxed mt-5 max-w-2xl mx-auto">
            {cta.subheading}
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            variant="gold"
            size="sm"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-deep"
            shimmer
          >
            <Phone className="w-4 h-4 mr-2 fill-current" aria-hidden="true" />
            {cta.cta}
          </Button>
          <Link
            href="#consultas"
            className="flex h-8 items-center justify-center gap-2 px-3 text-xs font-body font-medium text-white border border-white/30 rounded-full hover:bg-white/10 transition-colors focus-visible:outline-white focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Ver consultas <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <SectionWave fill="#24113D" />
    </section>
  );
};

function ImageBrandElements() {
  return (
    <>
      <Image
        src="/images/brand/mao-com-duas-cartas.png"
        alt="Elemento decorativo mão com cartas"
        className="pointer-events-none absolute top-6 left-4 sm:left-8 w-28 h-40 sm:w-36 sm:h-48 z-0 opacity-[0.09] blur-[0.4px] mix-blend-screen hand-sway"
        width={544}
        height={680}
        style={{ objectFit: "contain", transformOrigin: "center bottom" }}
      />
      <Image
        src="/images/brand/carta-justica.png"
        alt="Elemento decorativo carta A Justiça"
        className="pointer-events-none absolute bottom-4 right-4 sm:right-8 w-24 h-36 sm:w-32 sm:h-44 z-0 opacity-[0.08] blur-[0.5px] mix-blend-screen"
        width={425}
        height={669}
        style={{ objectFit: "contain" }}
      />
    </>
  );
}
