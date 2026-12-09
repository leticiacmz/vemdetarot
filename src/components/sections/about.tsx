
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { about } from "@/data/content";
import { contact } from "@/data/config";
import { whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SectionWave } from "@/components/ui/section-wave";

const whatsappHref = whatsappLink(
  contact.whatsapp,
  "Olá! Gostaria de saber mais sobre as consultas de tarô e agendar uma leitura.",
);

export const About = () => {
  return (
    <section
      id="sobre"
      className="relative bg-white pt-10 pb-16 sm:pt-14 sm:pb-22 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-5">
          {/* Fotografia e elementos decorativos */}
          <div className="relative isolate mx-auto w-full max-w-[350px] lg:sticky lg:top-28 lg:mx-auto lg:translate-x-5">
            {/* Iluminação atrás da fotografia */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-purple-main/15 via-violet/10 to-transparent blur-2xl"
            />

            {/* Fotografia principal */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] shadow-mystic">
              <Image
                src="/vemdetarot/images/brand/rosana-tarologa.jpg"
                alt={about.imageAlt}
                fill
                priority
                sizes="(max-width: 1023px) 90vw, 390px"
                className="object-cover object-center illustration-hover"
                data-lightbox-src="/vemdetarot/images/brand/rosana-tarologa.jpg"
                data-lightbox-alt={about.imageAlt}
              />
            </div>

            {/* Ramo superior direito */}
            <Image
              src="/vemdetarot/images/brand/ramo-direito.png"
              alt=""
              aria-hidden="true"
              width={108}
              height={137}
              sizes="108px"
              className="pointer-events-none absolute -right-5 -top-5 z-20 h-20 w-16 select-none object-contain opacity-60"
            />

            {/* Ramo inferior esquerdo */}
            <Image
              src="/vemdetarot/images/brand/ramo-esquerdo.png"
              alt=""
              aria-hidden="true"
              width={107}
              height={137}
              sizes="107px"
              className="pointer-events-none absolute -bottom-7 -left-6 z-20 h-20 w-16 select-none object-contain opacity-60"
            />

            {/* Estrelas e símbolos */}
            <Image
              src="/vemdetarot/images/brand/estrelas-simbolos.png"
              alt=""
              aria-hidden="true"
              width={70}
              height={470}
              sizes="70px"
              className="pointer-events-none absolute -left-8 top-[15%] z-20 h-[180px] w-14 select-none object-contain opacity-40"
            />
          </div>

          {/* Conteúdo textual */}
          <div className="min-w-0 w-full space-y-4 lg:py-3 lg:pr-5 lg:pl-1">
            <div className="text-center mb-9 sm:mb-11">
              <div className="section-kicker" style={{ color: "#7650A8" }}>
                <span className="section-symbol section-symbol-glow" aria-hidden="true" style={{ color: "#9A72D0" }}>6</span>
                <span>{about.kicker}</span>
              </div>

              <h2 className="consultation-section-heading font-title text-title-xl sm:text-title-2xl text-purple-deep leading-snug mt-4">
                Quem está por trás das cartas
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

            <div className="w-full min-w-0 space-y-5">
              {about.body.map((paragraph, i) => (
                <p
                  key={i}
                  className="w-full font-body text-body-base text-slate-700 leading-relaxed sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-col gap-4 pt-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                asChild
                variant="gold"
                size="sm"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                shimmer
              >
                <Phone className="mr-2 h-4 w-4 fill-current" aria-hidden="true" />
                {about.cta}
              </Button>

              <Link
                href="#consultas"
                className="inline-flex h-8 items-center justify-center gap-2 rounded-full border border-purple-main px-3 font-body text-xs font-medium text-purple-main transition-colors hover:bg-purple-main hover:text-white focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Ver consultas
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <SectionWave fill="#FAF7FF" />
    </section>
  );
};
