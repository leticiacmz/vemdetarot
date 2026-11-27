
/* ==========================================================================
   Vem de Tarot — Consultas
   Conteúdo real da profissional Rosana (Rô).
   Três modalidades: perguntas avulsas, por tempo e tiragens fixas.
   ========================================================================== */

export interface ConsultationModality {
  id: string;
  name: string;
  tagline: string;
  description: string;
  options: string[];
  highlight?: string;
  includes?: string[];
  whatsappMessage: string;
  image: string;
  alt: string;
}

export const consultations: ConsultationModality[] = [
  {
    id: "perguntas-avulsas",
    name: "Perguntas avulsas",
    tagline: "Foco em questões pontuais",
    description:
      "Uma leitura objetiva para esclarecer dúvidas e explorar questões específicas da sua vida.",
    options: ["1 pergunta", "2 perguntas", "3 perguntas"],
    highlight: "Ideal para quem busca respostas mais direcionadas.",
    whatsappMessage:
      "Olá! Vi o site Vem de Tarot e gostaria de saber mais sobre a modalidade de perguntas avulsas (1, 2 ou 3 perguntas).",
    image: "/images/brand/carta-estrela.png",
    alt: "Carta de tarot A Estrela — modalidade perguntas avulsas",
  },
  {
    id: "tiragem-por-tempo",
    name: "Tiragem por tempo",
    tagline: "Liberdade para explorar vários assuntos",
    description:
      "Uma leitura mais aprofundada, em que você escolhe a duração e pode explorar diferentes questões no seu ritmo.",
    options: [
      "30 minutos — em média, até 6 perguntas",
      "40 minutos — em média, até 10 perguntas",
      "1 hora — em média, 12 a 14 perguntas",
    ],
    highlight:
      "As quantidades são estimativas, não limites. Organize suas perguntas por prioridade e aproveite o tempo para explorar os assuntos mais importantes para você.",
    whatsappMessage:
      "Olá! Vi o site Vem de Tarot e gostaria de saber mais sobre a modalidade de tiragem por tempo (30, 40 ou 60 minutos).",
    image: "/images/brand/carta-forca.png",
    alt: "Carta de tarot A Força — modalidade tiragem por tempo",
  },
  {
    id: "tiragens-fixas",
    name: "Tiragens fixas",
    tagline: "Leituras para situações específicas",
    description:
      "Tiragens prontas, cada uma com uma proposta e perguntas próprias para investigar situações específicas da sua vida.",
    options: [],
    highlight:
      "Uma opção para quem se identifica com a proposta de alguma tiragem disponível.",
    whatsappMessage:
      "Olá! Vi o site Vem de Tarot e gostaria de saber mais sobre as tiragens fixas disponíveis.",
    image: "/images/brand/carta-diabo.png",
    alt: "Carta de tarot O Diabo — modalidade tiragens fixas",
  },
] as const;

/* Mensagem padrão de WhatsApp para uso geral */
export const generalWhatsAppMessage =
  "Olá! Vi o site Vem de Tarot e gostaria de saber mais sobre as consultas e agendar uma leitura.";

/* Chamada para quando não houver valores reais */
export const pricePlaceholder = "Consulte valores pelo WhatsApp";
