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
    <section id="sobre" className="py-16 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-start">
          {/* Image column — ~40% width */}
          <div className="order-2 lg:order-1 mb-12 lg:mb-0 flex justify-center">
            <div className="relative max-w-[600px] w-full">
              <div className="absolute -inset-6 bg-gradient-to-br from-purple-main to-violet rounded-3xl blur opacity-20 pointer-events-none" />
              <Image
                src="/images/brand/rosana-tarologa.jpg"
                alt={about.imageAlt}
                className="relative z-10 w-full h-full rounded-3xl border border-lilac-light/40 shadow-mystic object-cover"
                priority
                width={520}
                height={693}
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
              {/* Decorative subtle elements */}
              <Image
                src="/images/brand/ramo-direito.png"
                alt="Elemento decorativo ramo"
                className="absolute -top-6 -right-6 w-24 h-20 opacity-40 pointer-events-none"
                width={108}
                height={137}
                style={{ objectFit: "contain" }}
              />
              <Image
                src="/images/brand/ramo-esquerdo.png"
                alt="Elemento decorativo ramo"
                className="absolute -bottom-6 -left-6 w-24 h-20 opacity-40 pointer-events-none"
                width={107}
                height={137}
                style={{ objectFit: "contain" }}
              />
              <Image
                src="/images/brand/estrelas-simbolos.png"
                alt="Estrelas e símbolos"
                className="absolute -top-1/6 -left-8 w-16 h-[200px] opacity-25 pointer-events-none"
                width={70}
                height={470}
                style={{ objectFit: "contain" }}
              />
            </div>
          </div>

          {/* Text column — ~60% width */}
          <div className="order-1 lg:order-2 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lilac-light text-purple-main text-xs font-body font-medium border border-lavender/50">
              {about.kicker}
            </div>
            <h2 className="font-title text-title-3xl md:text-title-4xl font-bold text-purple-deep leading-tight tracking-tighter">
              {about.heading}
            </h2>
            <div className="space-y-8">
              {about.body.map((paragraph, i) => (
                <p key={i} className="text-body-base text-slate-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <Button
                asChild
                variant="gold"
                size="lg"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
                {about.cta}
              </Button>
              <Link
                href="#consultas"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-body font-medium text-purple-main bg-transparent border border-purple-main rounded-full hover:bg-purple-main hover:text-white transition-colors focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Ver consultas <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
