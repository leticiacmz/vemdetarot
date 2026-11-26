import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hero } from "@/data/content";
import { contact } from "@/data/config";
import { whatsappLink } from "@/lib/utils";

const whatsappHref = whatsappLink(
  contact.whatsapp,
  "Olá! Vi o site Vem de Tarot e gostaria de agendar uma consulta.",
);

export const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-[70vh] sm:min-h-[85vh] flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Decorative background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-violet/20 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[600px] h-[600px] rounded-full bg-purple-main/25 blur-[100px] pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gold-soft/10 blur-[90px] pointer-events-none" />
      </div>

      <div className="relative z-10 w-full px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text content */}
          <div className="space-y-6 lg:space-y-8 max-w-lg lg:max-w-none">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lilac-light text-purple-main text-xs font-medium border border-lavender/50">
              {hero.kicker}
            </div>
            <h1
              id="hero-heading"
              className="font-celestial text-celestial-4xl md:text-celestial-5xl lg:text-celestial-6xl font-normal text-purple-deep leading-tight tracking-tighter"
            >
              {hero.headline}
            </h1>
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-lg">
              {hero.subheadline}
            </p>
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed mt-4 max-w-lg">
              {hero.subheadlineSecond}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-6">
              <Button
                asChild
                variant="gold"
                size="lg"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {hero.primaryCta}
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#consultas">{hero.secondaryCta}</Link>
              </Button>
            </div>

            <div className="flex items-center gap-3 mt-10 text-sm text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-purple-main animate-pulse" aria-hidden="true" />
                Consultas online
              </span>
              <span className="w-px h-4 bg-slate-300" aria-hidden="true" />
              <span>Atendimento pelo WhatsApp</span>
            </div>
          </div>

          {/* Visual content — brand imagery */}
          <div className="relative h-[480px] sm:h-[560px] lg:h-[620px] flex items-center justify-center">
            {/* Main brand image: A Estrela card */}
            <Image
              src="/images/brand/carta-estrela.png"
              alt={hero.imageAlt}
              className="relative z-10 max-w-full max-h-full shadow-mystic drop-shadow-[0_0_40px_rgba(137,85,216,0.35)]"
              priority
              width={500}
              height={700}
              style={{ objectFit: "contain" }}
            />
            {/* Decorative sun element */}
            <Image
              src="/images/brand/sol.png"
              alt="Elemento solar da identidade visual"
              className="absolute -top-6 -right-6 w-24 h-24 opacity-60 animate-pulse pointer-events-none"
              width={256}
              height={256}
              style={{ objectFit: "contain" }}
            />
            {/* Decorative stars/symbols element */}
            <Image
              src="/images/brand/estrelas-simbolos.png"
              alt="Estrelas e símbolos da identidade visual"
              className="absolute -bottom-10 -left-10 w-10 h-80 opacity-50 pointer-events-none"
              width={70}
              height={470}
              style={{ objectFit: "contain" }}
            />
            {/* Decorative glow cards */}
            <div className="absolute -top-8 -left-8 w-24 h-24 bg-gold-soft/20 rounded-full blur-xl pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-violet/20 rounded-full blur-xl pointer-events-none" />
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="#consultas"
            className="flex flex-col items-center gap-2 text-slate-500 hover:text-purple-main transition-colors focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <ArrowDown className="w-5 h-5" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-wider">Conhecer consultas</span>
          </a>
        </div>
      </div>
    </section>
  );
};
