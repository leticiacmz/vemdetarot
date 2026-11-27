import Image from "next/image";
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
      className="relative min-h-[60vh] sm:min-h-[70vh] lg:min-h-[75vh] flex items-center justify-center overflow-hidden bg-bg-light"
      aria-labelledby="hero-heading"
    >
      {/* Decorative background glow — sutil e integrado */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-violet/15 blur-[140px] pointer-events-none"
        />
        <div
          className="absolute bottom-0 right-1/2 translate-x-1/2 w-[600px] h-[600px] rounded-full bg-purple-main/20 blur-[110px] pointer-events-none"
        />
        <div
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gold-soft/8 blur-[80px] pointer-events-none"
        />
      </div>

      <div className="relative z-10 w-full px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text content */}
          <div className="space-y-6 lg:space-y-8 max-w-lg lg:max-w-none">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lilac-light text-purple-main text-xs font-body font-medium border border-lavender/50"
            >
              {hero.kicker}
            </div>
            <h1
              id="hero-heading"
              className="font-title text-title-3xl md:text-title-4xl font-bold text-purple-deep leading-tight tracking-tighter"
            >
              {hero.headline}
            </h1>
            <p className="text-body-base text-slate-700 leading-relaxed max-w-lg">
              {hero.subheadline}
            </p>
            <p className="text-body-base text-slate-700 leading-relaxed mt-4 max-w-lg">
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
              <Button variant="outline" size="lg" href="#consultas">
                {hero.secondaryCta}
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

          {/* Visual content — brand imagery imersiva */}
          <div className="relative h-[480px] sm:h-[560px] lg:h-[640px] flex items-center justify-center overflow-hidden">
            {/* Efeito névoa roxa atrás das cartas */}
            <div className="absolute inset-0 -z-1 bg-gradient-to-b from-purple-main/30 via-violet/15 to-transparent" />
            <div
              className="absolute top-1/4 left-1/6 w-[560px] h-[560px] rounded-full bg-violet/20 blur-[130px] pointer-events-none"
            />
            <div
              className="absolute bottom-1/4 right-1/6 w-[460px] h-[460px] rounded-full bg-purple-main/18 blur-[100px] pointer-events-none"
            />

            {/* Carta secundária: A Torre — atrás, menor, rotação */}
            <Image
              src="/images/brand/carta-torre.png"
              alt="Carta de tarot A Torre — elemento secundário"
              className="relative z-20 max-w-full max-h-full opacity-85 mask-[linear-gradient(to_bottom,black,transparent_65%)] floating-card"
              width={334}
              height={532}
              style={{
                objectFit: "contain",
                transform: "rotate(-6deg)",
                transformOrigin: "center",
              }}
            />

            {/* Carta principal: A Estrela — à frente, maior destaque */}
            <Image
              src="/images/brand/carta-estrela.png"
              alt={hero.imageAlt}
              className="relative z-30 max-w-full max-h-full opacity-100 drop-shadow-[0_24px_48px_rgba(36,17,61,0.22)] mask-[linear-gradient(to_bottom,black,transparent_75%)] floating-card"
              priority
              width={417}
              height={662}
              style={{
                objectFit: "contain",
                transform: "rotate(2deg)",
                transformOrigin: "center",
              }}
            />
            {/* Decorative sun element */}
            <Image
              src="/images/brand/sol.png"
              alt="Elemento solar"
              className="absolute -top-2 -right-2 w-28 h-28 opacity-55 pointer-events-none illustration-hover"
              width={256}
              height={256}
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#consultas"
            className="flex flex-col items-center gap-2 text-slate-500 hover:text-purple-main transition-colors focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <ArrowDown className="w-5 h-5" aria-hidden="true" />
            <span className="text-xs font-body font-medium uppercase tracking-wider">
              Conhecer consultas
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};
