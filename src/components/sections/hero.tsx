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
          <div className="space-y-6 lg:space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lilac-light text-purple-main text-xs font-medium border border-lavender/50">
              {hero.kicker}
            </div>
            <h1
              id="hero-heading"
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-purple-deep leading-tight tracking-tight"
            >
              {hero.headline}
            </h1>
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-lg">
              {hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-4">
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

            <div className="flex items-center gap-3 mt-8 text-sm text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-purple-main animate-pulse" aria-hidden="true" />
                Consultas online
              </span>
              <span className="w-px h-4 bg-slate-300" aria-hidden="true" />
              <span>Atendimento pelo WhatsApp</span>
            </div>
          </div>

          {/* Visual content */}
          <div className="relative h-[520px] lg:h-[640px] flex items-center justify-center">
            <Image
              src="/images/hero-tarot.svg"
              alt={hero.imageAlt}
              className="relative z-10 max-w-full max-h-full shadow-mystic rounded-2xl border border-white/40"
              priority
              width={900}
              height={600}
              style={{ objectFit: "contain" }}
            />
            {/* Decorative cards */}
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-gold-soft/20 rounded-full blur-xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-violet/20 rounded-full blur-xl pointer-events-none" />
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
