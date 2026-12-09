
"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/content";
import { contact } from "@/data/config";
import { whatsappLink } from "@/lib/utils";

const schedulingMessage =
  "Oii! Vi o site Vem de Tarot e gostaria de agendar uma consulta.";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = useCallback(() => setIsOpen(false), []);

  const whatsappHref = whatsappLink(
    contact.whatsapp,
    schedulingMessage,
  );

  const headerLinks = [
    { href: "#inicio", label: "INÍCIO" },
    ...navLinks,
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-bg-light/90 backdrop-blur-md border-b border-lilac-light shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="relative z-20">
        <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          {/* Logo */}
          <a
            href="#inicio"
            className="flex items-center gap-2 text-purple-deep focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2 lg:justify-self-start"
          >
            <Image
              src="/vemdetarot/images/brand/mao-com-duas-cartas.png"
              alt="Logo Vem de Tarot"
              className="h-9 w-9 object-contain"
              width={544}
              height={680}
              style={{ objectFit: "contain" }}
            />

            <span className="site-brand" aria-label="Vem de Tarot">
              <span>Vem de</span>
              <span>Tarot</span>
            </span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-5 lg:gap-6 md:flex lg:justify-self-center">
            {headerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={
                  link.href.startsWith("https://") ? "_blank" : undefined
                }
                rel={
                  link.href.startsWith("https://")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="nav-link font-body text-[12px] font-semibold uppercase text-slate-700 transition-colors hover:text-purple-main focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop WhatsApp CTA */}
          <div className="hidden self-center flex-col items-center justify-center gap-2 text-center md:flex lg:justify-self-end">
            <span className="btn-schedule text-purple-deep">
              Agende sua consulta
            </span>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-purple-main px-3 py-[3px] text-[10px] leading-tight font-body font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-purple-deep hover:shadow-md focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              WhatsApp
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="rounded-lg p-2 text-purple-deep transition-colors hover:bg-lilac-light focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2 md:hidden"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile menu overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-bg-light/95 backdrop-blur-md"
          onClick={closeMenu}
        >
          <div className="absolute right-6 top-6">
            <button
              onClick={closeMenu}
              className="rounded-lg p-2 text-purple-deep transition-colors hover:bg-lilac-light focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
              aria-label="Fechar menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="mx-auto max-w-xl px-6 pt-32 text-center">
            {headerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={
                  link.href.startsWith("https://") ? "_blank" : undefined
                }
                rel={
                  link.href.startsWith("https://")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="block py-4 font-body text-xl font-semibold uppercase text-slate-700 transition-colors hover:text-purple-main focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}

            <div className="mt-8 flex flex-col items-center gap-3">
              <span className="btn-schedule text-purple-deep">
                Agende sua consulta
              </span>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-purple-main px-3 py-1 text-[10px] leading-tight font-body font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-purple-deep hover:shadow-md focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
                onClick={closeMenu}
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
