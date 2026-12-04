
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { hero } from "@/data/content";
import { contact } from "@/data/config";
import { whatsappLink } from "@/lib/utils";
import { SectionWave } from "@/components/ui/section-wave";

const whatsappHref = whatsappLink(
  contact.whatsapp,
  "Olá! Vi o site Vem de Tarot e gostaria de agendar uma consulta.",
);

export const Hero = () => {
  return (
    <section
      id="inicio"
      className="hero-section relative isolate min-h-[auto] py-12 sm:py-14 lg:min-h-[66vh] flex items-center justify-center text-white"
      aria-labelledby="hero-heading"
    >
      {/* Background glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-violet/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[600px] h-[600px] rounded-full bg-purple-main/15 blur-[90px]" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gold-soft/4 blur-[60px]" />
      </div>

      <div className="relative z-10 w-full px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          {/* Text content */}
          <div className="space-y-4 lg:space-y-5 max-w-xl lg:max-w-none">
            <div className="mb-4">
              <div className="consultation-section-kicker hero-kicker" style={{ color: "#D7B875" }}>
                <span className="consultation-section-symbol" aria-hidden="true" style={{ color: "#D7B875" }}>6</span>
                <span>{hero.kicker}</span>
              </div>
            </div>

            <h1
              id="hero-heading"
              className="font-body text-title-xl md:text-title-2xl text-white leading-[1.8] tracking-tight font-medium"
            >
              {hero.headline}
            </h1>

            <p className="text-body-base text-lilac-light leading-relaxed max-w-lg">
              {hero.subheadline}
            </p>

            <p className="text-body-base text-lilac-light leading-relaxed mt-4 max-w-lg">
              {hero.subheadlineSecond}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 pt-4">
              <Button
                asChild
                variant="gold"
                size="sm"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                shimmer
              >
                <Phone className="mr-1 h-4 w-4 fill-current" aria-hidden="true" />
                {hero.primaryCta}
              </Button>

              <Button variant="outline" size="sm" href="#consultas">
                {hero.secondaryCta}
              </Button>
            </div>

            <div className="flex items-center gap-3 mt-6 text-sm text-slate-300">
              <span className="flex items-center gap-1">
                <span
                  className="w-2 h-2 rounded-full bg-green-500 animate-pulse"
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
          <div className="relative h-[320px] sm:h-[380px] lg:h-[440px] max-w-[480px] w-full mx-auto flex items-center justify-center hero-card-stage">
            <div className="absolute inset-0 rounded-full bg-violet/10 blur-[100px] pointer-events-none" />
            <div className="hero-fireflies" aria-hidden="true">
              {Array.from({ length: 14 }, (_, index) => <span key={index} />)}
            </div>

            {/* Temperança — à esquerda, ao fundo */}
            <div className="hero-card-float hero-card-float-left absolute left-[3%] sm:left-[8%] top-[20%] z-[1] w-[32%] max-w-[180px]">
              <Image
                src="/images/brand/carta-temperanca.png"
                alt="Carta de tarot A Temperança"
                width={220}
                height={350}
                className="h-auto w-full opacity-90 drop-shadow-[0_16px_28px_rgba(36,17,61,0.24)] hero-card-image"
                style={{ transform: "rotate(-12deg)" }}
              />
            </div>

            {/* A Torre — à direita, ao fundo */}
            <div className="hero-card-float hero-card-float-right absolute right-[3%] sm:right-[8%] top-[14%] z-[1] w-[38%] max-w-[230px]">
              <Image
                src="/images/brand/carta-torre.png"
                alt="Carta de tarot A Torre"
                width={300}
                height={478}
                className="h-auto w-full opacity-95 drop-shadow-[0_16px_28px_rgba(36,17,61,0.24)] hero-card-image"
                style={{ transform: "rotate(9deg)" }}
              />
            </div>

            {/* A Estrela — centralizada em primeiro plano */}
            <div className="hero-card-float hero-card-float-center relative z-10 w-[46%] max-w-[290px]">
              <Image
                src="/images/brand/carta-estrela.png"
                alt="Carta de tarot A Estrela"
                width={375}
                height={596}
                priority
                className="h-auto w-full drop-shadow-[0_24px_48px_rgba(36,17,61,0.34)] hero-card-image"
                style={{ transform: "rotate(2deg)" }}
              />
            </div>

            {/* Decorative sun */}
            <Image
              src="/images/brand/sol.png"
              alt="Elemento solar"
              width={256}
              height={256}
              className="pointer-events-none absolute -top-1 right-0 w-16 h-16 opacity-55 illustration-hover"
            />
          </div>
        </div>
      </div>
      <SectionWave fill="#F5EFFE" />
    </section>
  );
};
