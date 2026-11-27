import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { cta } from "@/data/content";
import { contact } from "@/data/config";
import { whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const whatsappHref = whatsappLink(
  contact.whatsapp,
  "Olá! Vi o site Vem de Tarot e gostaria de agendar uma consulta pelo WhatsApp.",
);

export const CTA = () => {
  return (
    <section className="py-20 sm:py-26 relative overflow-hidden">
      {/* Decorative gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-deep via-purple-dark to-purple-deep" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-violet/25 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gold-soft/15 blur-[100px] pointer-events-none" />
      </div>

      {/* Decorative brand elements */}
      <ImageBrandElements />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-soft/20 text-gold-soft text-xs font-body font-medium border border-gold-soft/30 backdrop-blur-sm">
            {cta.kicker}
          </span>
          <h2 className="font-title text-title-3xl md:text-title-4xl font-bold text-white leading-tight tracking-tighter mt-4">
            {cta.heading}
          </h2>
          <p className="text-body-base text-lilac-light leading-relaxed mt-6 max-w-2xl mx-auto">
            {cta.subheading}
          </p>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            variant="gold"
            size="lg"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-deep"
          >
            <Phone className="w-5 h-5 mr-3" aria-hidden="true" />
            {cta.cta}
          </Button>
          <Link
            href="#consultas"
            className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-body font-medium text-white border border-white/30 rounded-full hover:bg-white/10 transition-colors focus-visible:outline-white focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Ver consultas <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

function ImageBrandElements() {
  return (
    <>
      <Image
        src="/images/brand/mao-com-duas-cartas.png"
        alt="Elemento decorativo mão com cartas"
        className="absolute -top-20 -left-20 w-64 h-80 opacity-30 pointer-events-none"
        width={544}
        height={680}
        style={{ objectFit: "contain" }}
      />
      <Image
        src="/images/brand/carta-diabo.png"
        alt="Elemento decorativo carta O Diabo"
        className="absolute -bottom-20 -right-20 w-48 h-64 opacity-30 pointer-events-none"
        width={434}
        height={689}
        style={{ objectFit: "contain" }}
      />
    </>
  );
}
