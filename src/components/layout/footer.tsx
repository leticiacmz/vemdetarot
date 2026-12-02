import Image from "next/image";
import { Phone, Mail } from "lucide-react";
import { contact, socialLinks } from "@/data/config";
import { whatsappLink } from "@/lib/utils";

const footerCopy = {
  copyright: "Vem de Tarot. Todos os direitos reservados.",
};

export const Footer = () => {
  const whatsappHref = whatsappLink(
    contact.whatsapp,
    "Olá! Vi o site Vem de Tarot e gostaria de agendar uma consulta.",
  );

  return (
    <footer className="bg-purple-deep text-white border-t border-purple-dark">
      <div className="max-w-7xl mx-auto px-6 py-8 sm:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-center md:gap-10">
          {/* Brand */}
          <div className="flex flex-col items-center space-y-3">
            <div className="flex items-center gap-2">
              <Image
                src="/images/brand/mao-com-duas-cartas.png"
                alt="Logo Vem de Tarot"
                className="w-10 h-10 object-contain"
                width={544}
                height={680}
                style={{ objectFit: "contain" }}
              />
              <span className="site-brand">
                Vem de<br />Tarot
              </span>
            </div>
            <p className="text-lavender text-xs leading-relaxed max-w-xs text-center">
              Consultas de tarô online, acolhedoras e profissionais.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-body font-semibold text-gold-soft tracking-wide uppercase">
              Contato
            </h3>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body flex items-center gap-3 text-sm text-lilac-light hover:text-white transition-colors focus-visible:outline-gold-soft focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              <span>{contact.whatsapp}</span>
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="font-body flex items-center gap-3 text-sm text-lilac-light hover:text-white transition-colors focus-visible:outline-gold-soft focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <Mail className="w-5 h-5" aria-hidden="true" />
              <span>{contact.email}</span>
            </a>
            <p className="text-xs text-lilac-light/70">
              {contact.city} • ✦ Consultas online
            </p>
          </div>

          {/* Instagram */}
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 shrink-0 rounded-full bg-purple-dark flex items-center justify-center text-white hover:bg-gold-soft hover:text-purple-deep transition-colors focus-visible:outline-gold-soft focus-visible:outline-2 focus-visible:outline-offset-2"
            aria-label="Instagram"
          >
            <svg
              className="w-5 h-5"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" />
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01" />
            </svg>
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-purple-dark/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-lilac-light/60">
          <p>{footerCopy.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
