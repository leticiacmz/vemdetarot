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
      "Você pode escolher entre uma, duas ou três perguntas. É uma opção para investigar questões mais pontuais, quando até três perguntas são suficientes para esclarecer suas dúvidas.",
    options: ["1 pergunta", "2 perguntas", "3 perguntas"],
    highlight: "Ideal para questões específicas",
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
      "Nessa modalidade, você escolhe a duração da consulta: 30 minutos, 40 minutos ou 1 hora. É ideal para quem tem várias dúvidas, quer explorar diferentes assuntos ou prefere ter mais liberdade para perguntar durante o atendimento.\n\nPara ter uma ideia, em 30 minutos geralmente conseguimos trabalhar até 6 perguntas; em 40 minutos, até 10; e em 1 hora, em torno de 12 a 14 perguntas. Mas essas quantidades são apenas uma estimativa, não uma regra! Já realizei consultas de 1 hora com apenas 6 perguntas, por exemplo.\n\nMinha dica é organizar suas perguntas por ordem de prioridade, assim conseguimos aproveitar melhor o tempo e começar pelo que é mais importante para você. E não precisa se limitar a um único assunto: você pode perguntar sobre relacionamentos, trabalho, vida financeira e qualquer outra questão que queira investigar.",
    options: ["30 minutos", "40 minutos", "1 hora"],
    highlight: "A quantidade de perguntas é uma estimativa, não uma regra",
    whatsappMessage:
      "Olá! Vi o site Vem de Tarot e gostaria de saber mais sobre a modalidade de tiragem por tempo (30, 40 ou 60 minutos).",
    image: "/images/brand/carta-forca.png",
    alt: "Carta de tarot A Força — modalidade tiragem por tempo",
  },
  {
    id: "tiragens-fixas",
    name: "Tiragens fixas",
    tagline: "Leituras prontas para situações específicas",
    description:
      "São tiragens prontas, desenvolvidas para investigar situações específicas. Cada uma tem uma proposta e perguntas próprias, que já fazem parte da leitura. Se você está vivendo uma situação que se encaixa na proposta de alguma delas, essa pode ser a opção ideal para você.",
    options: [],
    highlight: "Tiragens com proposta e perguntas próprias",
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
