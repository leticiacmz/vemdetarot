
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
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
      className="relative isolate min-h-[65vh] sm:min-h-[70vh] lg:min-h-[75vh] flex items-center justify-center overflow-hidden bg-purple-deep text-white after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-5 after:pointer-events-none after:bg-gradient-to-b after:from-transparent after:to-[#F5F0FC]"
      aria-labelledby="hero-heading"
    >
      {/* Background glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-violet/20 blur-[140px]" />
        <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[600px] h-[600px] rounded-full bg-purple-main/25 blur-[110px]" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gold-soft/8 blur-[80px]" />
      </div>

      <div className="relative z-10 w-full px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text content */}
          <div className="space-y-5 lg:space-y-7 max-w-lg lg:max-w-none">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lilac-light text-purple-main text-xs font-body font-medium border border-lavender/50">
              {hero.kicker}
            </div>

            <h1
              id="hero-heading"
              className="font-title text-title-3xl md:text-title-4xl font-bold text-white leading-tight tracking-tighter"
            >
              {hero.headline}
            </h1>

            <p className="text-body-base text-lilac-light leading-relaxed max-w-lg">
              {hero.subheadline}
            </p>

            <p className="text-body-base text-lilac-light leading-relaxed mt-4 max-w-lg">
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
                <Phone className="mr-1 h-4 w-4" aria-hidden="true" />
                {hero.primaryCta}
              </Button>

              <Button variant="outline" size="sm" href="#consultas">
                {hero.secondaryCta}
              </Button>
            </div>

            <div className="flex items-center gap-3 mt-8 text-sm text-slate-300">
              <span className="flex items-center gap-1">
                <span
                  className="w-2 h-2 rounded-full bg-purple-main animate-pulse"
                  aria-hidden="true"
                />
                Consultas online
              </span>

              <span
                className="w-px h-4 bg-slate-500"
                aria-hidden="true"
              />

              <span>Atendimento pelo WhatsApp</span>
            </div>
          </div>

          {/* Overlapping tarot cards */}
          <div className="relative h-[440px] sm:h-[520px] lg:h-[600px] flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-violet/10 blur-[100px] pointer-events-none" />

            {/* The Hanged Man — left, behind */}
            <Image
              src="/images/brand/carta-enforcado.png"
              alt="Carta de tarot O Enforcado"
              width={220}
              height={350}
              className="absolute left-[3%] sm:left-[8%] top-[20%] w-[34%] max-w-[220px] h-auto opacity-75 drop-shadow-[0_16px_28px_rgba(36,17,61,0.2)] floating-card"
              style={{
                transform: "rotate(-12deg)",
                transformOrigin: "center",
              }}
            />

            {/* The Tower — right, behind */}
            <Image
              src="/images/brand/carta-torre.png"
              alt="Carta de tarot A Torre"
              width={300}
              height={478}
              className="absolute right-[3%] sm:right-[8%] top-[14%] w-[42%] max-w-[300px] h-auto opacity-85 drop-shadow-[0_16px_28px_rgba(36,17,61,0.2)] floating-card"
              style={{
                transform: "rotate(9deg)",
                transformOrigin: "center",
              }}
            />

            {/* The Star — main card, foreground */}
            <Image
              src="/images/brand/carta-estrela.png"
              alt={hero.imageAlt}
              width={375}
              height={596}
              priority
              className="relative z-10 w-[48%] max-w-[375px] h-auto drop-shadow-[0_24px_48px_rgba(36,17,61,0.3)] floating-card"
              style={{
                transform: "rotate(2deg)",
                transformOrigin: "center",
              }}
            />

            {/* Decorative sun */}
            <Image
              src="/images/brand/sol.png"
              alt="Elemento solar"
              width={256}
              height={256}
              className="absolute -top-1 right-0 w-24 h-24 opacity-50 pointer-events-none illustration-hover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
