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
      className="relative min-h-[65vh] sm:min-h-[70vh] lg:min-h-[72vh] flex items-center justify-center bg-purple-deep text-white"
      aria-labelledby="hero-heading"
    >
      {/* Decorative background glow — sutil e integrado */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-violet/20 blur-[140px] pointer-events-none" />
        <div
          className="absolute bottom-0 right-1/2 translate-x-1/2 w-[600px] h-[600px] rounded-full bg-purple-main/25 blur-[110px] pointer-events-none" />
        <div
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gold-soft/10 blur-[80px] pointer-events-none" />
      </div>

      <div className="relative z-10 w-full px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text content */}
          <div className="space-y-5 lg:space-y-7 max-w-lg lg:max-w-none">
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

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 pt-5">
              <Button
                asChild
                variant="gold"
                size="sm"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {hero.primaryCta}
              </Button>
              <Button variant="outline" size="sm" href="#consultas">
                {hero.secondaryCta}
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

          {/* Visual content — brand imagery imersiva */}
          <div className="relative h-[440px] sm:h-[520px] lg:h-[600px] flex items-center justify-center overflow-hidden">
            {/* Efeito névoa roxa atrás das cartas */}
            <div className="absolute inset-0 -z-1 bg-gradient-to-b from-purple-main/25 via-violet/10 to-transparent" />
            <div
              className="absolute top-1/4 left-1/6 w-[480px] h-[480px] rounded-full bg-violet/15 blur-[120px] pointer-events-none" />
            <div
              className="absolute bottom-1/4 right-1/6 w-[400px] h-[400px] rounded-full bg-purple-main/15 blur-[90px] pointer-events-none" />

            {/* Carta secundária: A Torre — atrás, menor, rotação */}
            <Image
              src="/images/brand/carta-torre.png"
              alt="Carta de tarot A Torre — elemento secundário"
              className="relative z-20 max-w-full max-h-full opacity-80 mask-[linear-gradient(to_bottom,black,transparent_65%)] floating-card"
              width={300}
              height={478}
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
              className="relative z-30 max-w-full max-h-full opacity-100 drop-shadow-[0_20px_40px_rgba(36,17,61,0.2)] mask-[linear-gradient(to_bottom,black,transparent_75%)] floating-card"
              priority
              width={375}
              height={596}
              style={{
                objectFit: "contain",
                transform: "rotate(2deg)",
                transformOrigin: "center",
              }}
            />

            {/* Carta terciária: O Enforcado — discretamente atrás, menor */}
            <Image
              src="/images/brand/carta-enforcado.png"
              alt="Carta de tarot O Enforcado — elemento terciário"
              className="relative z-15 max-w-full max-h-full opacity-70 mask-[linear-gradient(to_bottom,black,transparent_50%)] floating-card"
              width={220}
              height={350}
              style={{
                objectFit: "contain",
                transform: "rotate(-12deg)",
                transformOrigin: "center",
              }}
            />

            {/* Decorative sun element */}
            <Image
              src="/images/brand/sol.png"
              alt="Elemento solar"
              className="absolute -top-1 -right-1 w-24 h-24 opacity-50 pointer-events-none illustration-hover"
              width={256}
              height={256}
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>

        <div className="mt-8 flex justify-center">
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
