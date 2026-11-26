"use client";

import { useEffect, useState, useCallback } from "react";
import { Menu, X, Moon } from "lucide-react";
import { navLinks } from "@/data/content";
import { contact, socialLinks } from "@/data/config";
import { whatsappLink } from "@/lib/utils";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 10,
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = useCallback(() => setIsOpen(false), []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-bg-light/90 backdrop-blur-md border-b border-lilac-light shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="relative z-20">
        <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          {/* Logo */}
          <a
            href="#inicio"
            className="flex items-center gap-2 text-purple-deep font-serif text-xl font-bold tracking-tight focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <span className="w-8 h-8 rounded-full bg-purple-main flex items-center justify-center text-white text-xs font-bold shadow-mystic">
              VT
            </span>
            <span>Vem de Tarot</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-700 hover:text-purple-main transition-colors focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-slate-700 hover:text-purple-main transition-colors flex items-center gap-1 focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <Moon className="w-4 h-4" aria-hidden="true" />
              <span>Instagram</span>
            </a>
          </div>

          {/* Desktop CTA - single scheduling area */}
          <div className="hidden md:flex items-center gap-3">
            <div className="text-right">
              <div className="font-celestial text-celestial-sm font-normal text-purple-deep tracking-tighter leading-none">
                Agende sua consulta
              </div>
              <a
                href={whatsappLink(
                  contact.whatsapp,
                  "Olá! Vi o site Vem de Tarot e gostaria de agendar uma consulta.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-purple-main underline underline-offset-4 hover:text-purple-dark transition-colors focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden p-2 text-purple-deep hover:bg-lilac-light rounded-lg focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
            aria-expanded={isOpen}
            aria-label="Abrir menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile menu overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-bg-light/95 backdrop-blur-md"
          onClick={closeMenu}
          aria-hidden="true"
        >
          <div className="absolute top-6 right-6">
            <button
              onClick={closeMenu}
              className="p-2 text-purple-deep hover:bg-lilac-light rounded-lg focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
              aria-label="Fechar menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="max-w-xl mx-auto pt-32 px-6 text-center">
            <a
              href="#inicio"
              className="block py-4 text-2xl font-serif font-bold text-purple-deep hover:text-purple-main transition-colors focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
              onClick={closeMenu}
            >
              Início
            </a>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-4 text-lg font-medium text-slate-700 hover:text-purple-main transition-colors focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-8 flex flex-col gap-3 items-center">
              <div className="text-right w-full">
                <div className="font-celestial text-celestial-base font-normal text-purple-deep tracking-tighter leading-none mb-1">
                  Agende sua consulta
                </div>
                <a
                  href={whatsappLink(
                    contact.whatsapp,
                    "Olá! Gostaria de falar pelo WhatsApp sobre as consultas de tarô.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-purple-main underline underline-offset-4 hover:text-purple-dark transition-colors focus-visible:underline"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
