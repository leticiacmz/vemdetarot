"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { X } from "lucide-react";

interface LightboxImage {
  src: string;
  alt: string;
}

export function ImageLightboxProvider({ children }: { children: ReactNode }) {
  const [activeImage, setActiveImage] = useState<LightboxImage | null>(null);

  const close = useCallback(() => setActiveImage(null), []);

  useEffect(() => {
    if (!activeImage) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeImage, close]);

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const image = target.closest<HTMLImageElement>("img[data-lightbox-src]");
    if (!image) return;

    event.preventDefault();
    event.stopPropagation();
    setActiveImage({
      src: image.dataset.lightboxSrc ?? image.currentSrc ?? image.src,
      alt: image.dataset.lightboxAlt ?? image.alt ?? "Imagem ampliada",
    });
  };

  return (
    <div className="flex min-h-screen flex-col" onClick={handleClick}>
      {children}
      {activeImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#160B25]/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            aria-label="Fechar imagem ampliada"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative flex max-h-[88vh] max-w-[min(92vw,900px)] items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-purple-deep/40 p-2 shadow-[0_24px_90px_rgba(0,0,0,0.45)]"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              width={1200}
              height={1600}
              sizes="92vw"
              className="max-h-[84vh] w-auto max-w-full rounded-xl object-contain"
              priority
            />
          </div>
        </div>
      )}
    </div>
  );
}
