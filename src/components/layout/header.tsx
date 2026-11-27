"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/content";
import { contact, socialLinks } from "@/data/config";
import { whatsappLink } from "@/lib/utils";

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

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-bg-light/90 backdrop-blur-md border-b border-lilac-light shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="relative z-20">
        <nav className="flex items-center justify-between px-6 py-3 max-w-7xl mx-auto">
          {/* Logo */}
          <a
            href="#inicio"
            className="flex items-center gap-2 text-purple-deep font-title font-bold tracking-tight focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Image
              src="/images/brand/mao-com-duas-cartas.png"
              alt="Logo Vem de Tarot"
              className="w-9 h-9 object-contain"
              width={544}
              height={680}
              style={{ objectFit: "contain" }}
            />
            <span className="site-brand">Vem de Tarot</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-sm font-medium text-slate-700 hover:text-purple-main transition-colors focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm font-medium text-slate-700 hover:text-purple-main transition-colors flex items-center gap-1 focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <svg
                className="w-4 h-4"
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

          {/* Desktop CTA - single clickable scheduling button */}
          <div className="flex flex-col items-center gap-1 text-right">
            <span className="font-title text-title-xs font-normal text-purple-deep tracking-tighter leading-none">
              Agende sua consulta
            </span>
            <a
              href={whatsappLink(
                contact.whatsapp,
                "Olá! Vi o site Vem de Tarot e gostaria de agendar uma consulta.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 px-4 py-2 text-sm font-body font-medium text-white border border-purple-main hover:bg-purple-main hover:text-white transition-colors focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              WhatsApp
            </a>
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
              className="block py-4 text-2xl font-title font-bold text-purple-deep hover:text-purple-main transition-colors focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
              onClick={closeMenu}
            >
              Início
            </a>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body block py-4 text-lg font-medium text-slate-700 hover:text-purple-main transition-colors focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-8 flex flex-col gap-3 items-center">
              <a
                href={whatsappLink(
                  contact.whatsapp,
                  "Olá! Gostaria de falar pelo WhatsApp sobre as consultas de tarô.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-start gap-1 text-right w-full"
              >
                <span className="font-title text-title-base font-normal text-purple-deep tracking-tighter leading-none mb-1">
                  Agende sua consulta
                </span>
                <span className="text-sm font-medium text-purple-main underline underline-offset-4 hover:text-purple-dark transition-colors focus-visible:underline">
                  WhatsApp
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
