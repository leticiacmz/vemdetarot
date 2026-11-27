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
      className="bg-white py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">

          {/* Fotografia e elementos decorativos — lado esquerdo */}
          <div className="relative isolate mx-auto w-full max-w-[540px] lg:mx-0 lg:max-w-none">
            {/* Iluminação atrás da fotografia */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 -z-10 rounded-[3rem] bg-gradient-to-br from-purple-main/15 via-violet/10 to-transparent blur-2xl"
            />

            {/* Fotografia principal — fora de card, solta no fundo */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] shadow-mystic">
              <Image
                src="/images/brand/rosana-tarologa.jpg"
                alt={about.imageAlt}
                fill
                priority
                sizes="(max-width: 1023px) 90vw, (max-width: 1279px) 42vw, 540px"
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
              className="pointer-events-none absolute -right-6 -top-6 z-20 h-24 w-20 select-none object-contain opacity-55"
            />

            {/* Ramo inferior esquerdo */}
            <Image
              src="/images/brand/ramo-esquerdo.png"
              alt=""
              aria-hidden="true"
              width={107}
              height={137}
              sizes="107px"
              className="pointer-events-none absolute -bottom-8 -left-7 z-20 h-24 w-20 select-none object-contain opacity-55"
            />

            {/* Estrelas e símbolos */}
            <Image
              src="/images/brand/estrelas-simbolos.png"
              alt=""
              aria-hidden="true"
              width={70}
              height={470}
              sizes="70px"
              className="pointer-events-none absolute -left-9 top-[15%] z-20 h-[200px] w-16 select-none object-contain opacity-35"
            />
          </div>

          {/* Conteúdo textual — lado direito */}
          <div className="min-w-0 w-full space-y-8 lg:py-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-lavender/50 bg-lilac-light px-4 py-2 font-body text-xs font-medium text-purple-main">
              {about.kicker}
            </div>

            <h2 className="section-title max-w-none text-purple-deep">
              {about.heading}
            </h2>

            <div className="w-full min-w-0 space-y-8">
              {about.body.map((paragraph, i) => (
                <p
                  key={i}
                  className="w-full font-body text-[1.0625rem] leading-[1.8] text-slate-700 sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-col gap-4 pt-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                asChild
                variant="gold"
                size="lg"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone
                  className="mr-2 h-4 w-4"
                  aria-hidden="true"
                />
                {about.cta}
              </Button>

              <Link
                href="#consultas"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-purple-main px-6 py-3 font-body text-sm font-medium text-purple-main transition-colors hover:bg-purple-main hover:text-white focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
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
