/* ==========================================================================
   Vem de Tarot — Site configuration
   Centralize aqui as informações editáveis. Todos os valores são
   demonstrativos e devem ser substituídos pelos dados reais da profissional.
   ========================================================================== */

export const siteConfig = {
  name: "Vem de Tarot",
  title: "Vem de Tarot — Consultas de Tarô Online",
  description:
    "Consultas de tarô acolhedoras, claras e profissionais. Agende sua leitura online pelo WhatsApp.",
  url: "https://vemdetarot.com.br",
  author: "Vem de Tarot",
} as const;

/* Contato — valores demonstrativos */
export const contact = {
  whatsapp: "5511999999999", // DDI + DDD + número (sem símbolos)
  instagram: "@vemdetarot", // demonstrativo
  email: "contato@vemdetarot.com.br", // demonstrativo
  city: "São Paulo, SP",
} as const;

/* Links das redes sociais */
export const socialLinks = {
  instagram: "https://www.instagram.com/vemdetarot",
  whatsapp: `https://wa.me/5511999999999`,
} as const;

/* Preços e durações demonstrativos — fáceis de substituir */
export const pricing = {
  currency: "R$",
} as const;
