/* ==========================================================================
   Vem de Tarot — Consultas
   Conteúdo demonstrativo. Substitua pelos valores reais da profissional.
   ========================================================================== */

export interface Consultation {
  id: string;
  name: string;
  tagline: string;
  description: string;
  duration: string;
  price: string;
  priceLabel: string;
  includes: string[];
  whatsappMessage: string;
  image: string;
  alt: string;
}

export const consultations: Consultation[] = [
  {
    id: "uma-pergunta",
    name: "Uma Pergunta",
    tagline: "Foco em uma questão",
    description:
      "Uma leitura direta e objetiva para uma pergunta específica da sua vida. Ideal quando você precisa de clareza sobre um ponto em particular.",
    duration: "20 min",
    price: "89,00",
    priceLabel: "por consulta",
    includes: [
      "1 questão específica",
      "Leitura de 3 cartas",
      "Orientação prática",
    ],
    whatsappMessage:
      "Olá! Gostaria de agendar a consulta 'Uma Pergunta' (20 min — R$ 89,00).",
    image: "/images/consultation-uma-pergunta.jpg",
    alt: "Cartas de tarô sobre pano roxo — consulta Uma Pergunta",
  },
  {
    id: "consulta-completa",
    name: "Consulta Completa",
    tagline: "Visão aprofundada",
    description:
      "Uma leitura completa que abrange diferentes áreas da sua vida, com exploração de desafios, oportunidades e caminhos possíveis.",
    duration: "60 min",
    price: "189,00",
    priceLabel: "por consulta",
    includes: [
      "Várias áreas da vida",
      "Leitura de 7 cartas",
      "Análise detalhada",
    ],
    whatsappMessage:
      "Olá! Gostaria de agendar a consulta 'Consulta Completa' (60 min — R$ 189,00).",
    image: "/images/consultation-completa.jpg",
    alt: "Espalhamento de cartas de tarô — consulta completa",
  },
  {
    id: "amor-relacionamentos",
    name: "Amor e Relacionamentos",
    tagline: "Questões do coração",
    description:
      "Focada em assuntos afetivos, relacionamentos e parcerias. Uma leitura delicada para entender padrões, sentimentos e possibilidades no amor.",
    duration: "45 min",
    price: "149,00",
    priceLabel: "por consulta",
    includes: [
      "Área afetiva",
      "Leitura de 5 cartas",
      "Visão do par",
    ],
    whatsappMessage:
      "Olá! Gostaria de agendar a consulta 'Amor e Relacionamentos' (45 min — R$ 149,00).",
    image: "/images/consultation-amor.jpg",
    alt: "Cartas de tarô com elemento de amor — consulta afetiva",
  },
  {
    id: "panorama-geral",
    name: "Panorama Geral",
    tagline: "O momento atual",
    description:
      "Uma leitura de orientação sobre o momento atual da sua vida, tendências próximas e áreas que merecem atenção nos próximos meses.",
    duration: "40 min",
    price: "129,00",
    priceLabel: "por consulta",
    includes: [
      "Momento atual",
      "Leitura de 6 cartas",
      "Tendências próximas",
    ],
    whatsappMessage:
      "Olá! Gostaria de agendar a consulta 'Panorama Geral' (40 min — R$ 129,00).",
    image: "/images/consultation-panorama.jpg",
    alt: "Cartas de tarô e luas — consulta panorama geral",
  },
] as const;

/* Mensagem padrão de WhatsApp para uso geral */
export const generalWhatsAppMessage =
  "Olá! Vi o site Vem de Tarot e gostaria de saber mais sobre as consultas e agendar uma leitura.";
