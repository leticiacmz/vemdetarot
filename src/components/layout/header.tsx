
"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/content";
import { contact, socialLinks } from "@/data/config";
import { whatsappLink } from "@/lib/utils";

const schedulingMessage =
  "Olá! Vi o site Vem de Tarot e gostaria de agendar uma consulta.";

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

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-bg-light/90 backdrop-blur-md border-b border-lilac-light shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="relative z-20">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          {/* Logo */}
          <a
            href="#inicio"
            className="flex items-center gap-2 font-title font-bold tracking-tight text-purple-deep focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Image
              src="/images/brand/mao-com-duas-cartas.png"
              alt="Logo Vem de Tarot"
              className="h-9 w-9 object-contain"
              width={544}
              height={680}
              style={{ objectFit: "contain" }}
            />
            <span className="site-brand">Vem de Tarot</span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-title text-base font-medium text-slate-700 transition-colors hover:text-purple-main focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {link.label}
              </a>
            ))}

            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 font-title text-sm font-medium text-slate-700 transition-colors hover:text-purple-main focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <svg
                className="h-4 w-4"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01" />
              </svg>
              <span>Instagram</span>
            </a>
          </div>

          {/* Desktop WhatsApp CTA */}
          <div className="hidden flex-col items-center gap-1 text-center md:flex">
            <span className="font-title text-title-xs font-normal leading-none tracking-tighter text-purple-deep">
              Agende sua consulta
            </span>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-purple-main px-4 py-1.5 text-sm font-body font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-purple-deep focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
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
            <a
              href="#inicio"
              className="block py-4 font-title text-2xl font-bold text-purple-deep transition-colors hover:text-purple-main focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
              onClick={closeMenu}
            >
              Início
            </a>

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-4 font-title text-xl font-medium text-slate-700 transition-colors hover:text-purple-main focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}

            <div className="mt-8 flex flex-col items-center gap-3">
              <span className="font-title text-title-base font-normal tracking-tighter text-purple-deep">
                Agende sua consulta
              </span>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-purple-main px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-purple-deep focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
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
