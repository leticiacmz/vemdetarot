/* ==========================================================================
   Vem de Tarot — Utilitários
   ========================================================================== */

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(value: string) {
  return `R$ ${value}`;
}

export function whatsappLink(number: string, message?: string) {
  const text = message ? encodeURIComponent(message) : "";
  return `https://wa.me/${number}${text ? `?text=${text}` : ""}`;
}
