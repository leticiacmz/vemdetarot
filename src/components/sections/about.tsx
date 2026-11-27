
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { about } from "@/data/content";
import { contact } from "@/data/config";
import { whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const whatsappHref = whatsappLink(
  contact.whatsapp,
  "Olá! Gostaria de saber mais sobre as consultas de tarô e agendar uma leitura.",
);

export const About = () => {
  return (
    <section
      id="sobre"
      className="section-fade-to-light bg-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
		<div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-6">
          {/* Fotografia e elementos decorativos */}
          <div className="relative isolate mx-auto w-full max-w-[390px] lg:sticky lg:top-28 lg:mx-0 lg:ml-8">
            {/* Iluminação atrás da fotografia */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-purple-main/15 via-violet/10 to-transparent blur-2xl"
            />

            {/* Fotografia principal */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] shadow-mystic">
              <Image
                src="/images/brand/rosana-tarologa.jpg"
                alt={about.imageAlt}
                fill
                priority
                sizes="(max-width: 1023px) 90vw, 390px"
                className="object-cover object-center illustration-hover"
              />
            </div>

            {/* Ramo superior direito */}
            <Image
              src="/images/brand/ramo-direito.png"
              alt=""
              aria-hidden="true"
              width={108}
              height={137}
              sizes="108px"
              className="pointer-events-none absolute -right-5 -top-5 z-20 h-20 w-16 select-none object-contain opacity-50"
            />

            {/* Ramo inferior esquerdo */}
            <Image
              src="/images/brand/ramo-esquerdo.png"
              alt=""
              aria-hidden="true"
              width={107}
              height={137}
              sizes="107px"
              className="pointer-events-none absolute -bottom-7 -left-6 z-20 h-20 w-16 select-none object-contain opacity-50"
            />

            {/* Estrelas e símbolos */}
            <Image
              src="/images/brand/estrelas-simbolos.png"
              alt=""
              aria-hidden="true"
              width={70}
              height={470}
              sizes="70px"
              className="pointer-events-none absolute -left-8 top-[15%] z-20 h-[180px] w-14 select-none object-contain opacity-30"
            />
          </div>

          {/* Conteúdo textual */}
          <div className="min-w-0 w-full space-y-7 lg:py-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-lavender/50 bg-lilac-light px-4 py-2 font-body text-xs font-medium text-purple-main">
              {about.kicker}
            </div>

            <h2 className="section-title max-w-none text-purple-deep">
              {about.heading}
            </h2>

            <div className="w-full min-w-0 space-y-7">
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
              >
                <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                {about.cta}
              </Button>

              <Link
                href="#consultas"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-purple-main px-5 py-2.5 font-body text-sm font-medium text-purple-main transition-colors hover:bg-purple-main hover:text-white focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Ver consultas
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
