"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Voltar ao topo"
      className="fixed bottom-8 right-8 z-50 h-12 w-12 rounded-full bg-purple-main text-white shadow-mystic flex items-center justify-center transition-all hover:bg-purple-dark hover:scale-105 focus-visible:outline-purple-main focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <ArrowUp className="w-5 h-5" />
      <span className="sr-only">Voltar ao topo</span>
    </button>
  );
};
