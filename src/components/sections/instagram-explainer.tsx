import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { instagramExplainer } from "@/data/content";

export const InstagramExplainer = () => {
  return (
    <section
      id="instagram-explainer"
      className="py-12 sm:py-16 bg-white border-y border-lilac-light/50"
    >
      <div className="max-w-3xl mx-auto px-6">
        <div className="relative rounded-2xl overflow-hidden shadow-card border border-lilac-light/60 bg-lilac-light/40">
          {/* Decorative element */}
          <Image
            src="/images/brand/carta-temperanca.png"
            alt="Elemento decorativo carta Temperança"
            className="absolute -right-3 -top-3 w-32 h-48 opacity-30 pointer-events-none illustration-hover"
            width={425}
            height={669}
            style={{ objectFit: "contain" }}
          />
          <Image
            src="/images/brand/sol.png"
            alt="Elemento solar decorativo"
            className="absolute -left-3 -bottom-3 w-16 h-16 opacity-40 pointer-events-none illustration-hover"
            width={256}
            height={256}
            style={{ objectFit: "contain" }}
          />

          <div className="relative z-10 p-6 sm:p-10 text-center">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-purple-main text-xs font-body font-medium border border-lavender/60 shadow-soft mb-4 block">
              Conteúdo complementar
            </span>
            <h2 className="font-title text-title-xl sm:text-title-2xl font-bold text-purple-deep leading-tight tracking-tighter mb-5">
              {instagramExplainer.title}
            </h2>
            <p className="text-body-base text-slate-700 leading-relaxed mb-7 max-w-xl mx-auto">
              {instagramExplainer.description}
            </p>
            <Link
              href={instagramExplainer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-body font-medium text-purple-main bg-transparent border border-purple-main rounded-full hover:bg-purple-main hover:text-white transition-colors focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {instagramExplainer.cta}
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <p className="text-center mt-5 text-xs text-slate-500">
          Publicação no Instagram da profissional. Abre em uma nova aba.
        </p>
      </div>
    </section>
  );
};
