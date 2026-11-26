import Image from "next/image";
import { Phone, Mail } from "lucide-react";
import { navLinks } from "@/data/content";
import { contact, socialLinks } from "@/data/config";
import { whatsappLink } from "@/lib/utils";

export const Footer = () => {
  const whatsappHref = whatsappLink(
    contact.whatsapp,
    "Olá! Vi o site Vem de Tarot e gostaria de agendar uma consulta.",
  );

  return (
    <footer className="bg-purple-deep text-white border-t border-purple-dark">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <Image
                src="/images/brand/mao-com-duas-cartas.png"
                alt="Logo Vem de Tarot"
                className="w-10 h-10 object-contain"
                width={544}
                height={680}
                style={{ objectFit: "contain" }}
              />
              <span className="font-display text-xl font-bold tracking-tight">
                Vem de Tarot
              </span>
            </div>
            <p className="text-lavender text-sm leading-relaxed max-w-xs">
              Consultas de tarô online, acolhedoras e profissionais.
            </p>
            <div className="flex gap-4 mt-2">
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-purple-dark flex items-center justify-center text-white hover:bg-gold-soft hover:text-purple-deep transition-colors focus-visible:outline-gold-soft focus-visible:outline-2 focus-visible:outline-offset-2"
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
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"/>
              </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-gold-soft tracking-wide uppercase">
              Navegação
            </h3>
            {navLinks.filter((link) => link.href !== "#inicio").map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-sm text-lilac-light hover:text-white transition-colors focus-visible:outline-gold-soft focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="text-sm font-semibold text-gold-soft tracking-wide uppercase">
              Contato
            </h3>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-lilac-light hover:text-white transition-colors focus-visible:outline-gold-soft focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              <span>{contact.whatsapp}</span>
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-3 text-sm text-lilac-light hover:text-white transition-colors focus-visible:outline-gold-soft focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <Mail className="w-5 h-5" aria-hidden="true" />
              <span>{contact.email}</span>
            </a>
            <p className="text-xs text-lilac-light/70">
              {contact.city} • Consultas online
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-purple-dark/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-lilac-light/60">
          <p>{footerCopy.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

const footerCopy = {
  copyright: "© 2026 Vem de Tarot. Todos os direitos reservados.",
};
