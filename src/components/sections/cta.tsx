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
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[640px] rounded-full bg-violet/12 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[560px] h-[560px] rounded-full bg-gold-soft/8 blur-[80px] pointer-events-none" />
      </div>

      {/* Decorative brand elements */}
      <ImageBrandElements />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-soft/20 text-gold-soft text-xs font-body font-medium border border-gold-soft/30 backdrop-blur-sm">
            {cta.kicker}
          </span>
          <h2 className="font-title text-title-3xl md:text-title-4xl font-extrabold text-white leading-tight tracking-tighter mt-4">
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
          >
            <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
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
    </section>
  );
};

function ImageBrandElements() {
  return (
    <>
      <Image
        src="/images/brand/mao-com-duas-cartas.png"
        alt="Elemento decorativo mão com cartas"
        className="absolute -top-16 -left-16 w-48 h-64 opacity-25 pointer-events-none"
        width={544}
        height={680}
        style={{ objectFit: "contain" }}
      />
      <Image
        src="/images/brand/carta-diabo.png"
        alt="Elemento decorativo carta O Diabo"
        className="absolute -bottom-16 -right-16 w-40 h-56 opacity-25 pointer-events-none"
        width={434}
        height={689}
        style={{ objectFit: "contain" }}
      />
    </>
  );
}
