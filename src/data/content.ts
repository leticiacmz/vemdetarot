/* ==========================================================================
   Vem de Tarot — Conteúdo textual da landing page
   Todos os textos são demonstrativos e de fácil substituição.
   ========================================================================== */

export const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#consultas", label: "Consultas" },
  { href: "#sobre", label: "Sobre" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#faq", label: "FAQ" },
] as const;

export const hero = {
  kicker: "Consultas de tarô online",
  headline:
    "Encontre clareza e acolhimento nas cartas.",
  subheadline:
    "Leituras de tarô feitas com atenção, respeito e sigilo. Agende sua consulta pelo WhatsApp e receba uma leitura acolhedora, feita sob medida para o seu momento.",
  primaryCta: "Agendar pelo WhatsApp",
  secondaryCta: "Conhecer as consultas",
  imageAlt: "Composição editorial de cartas de tarô com elementos místicos",
} as const;

export const consultationsSection = {
  kicker: "Consultas",
  heading: "Escolha a leitura certa para você",
  subheading:
    "Quatro modalidades de consulta, com duração e preço demonstrativos. Todos os valores são de exemplo e devem ser confirmados no agendamento.",
  note:
    "Valores e durações demonstrativos. Consulte a profissional para confirmação.",
  cta: "Agendar consulta",
} as const;

export const about = {
  kicker: "Sobre",
  heading: "Quem está por trás das cartas",
  intro:
    "O tarô é uma ferramenta de autoconhecimento e acolhimento. Minha abordagem une sensibilidade, ética e respeito, oferecendo leituras que iluminam caminhos sem promessas milagrosas ou certezas absolutas sobre o futuro.",
  body:
    "Cada consulta é conduzida com atenção plena, ouvindo sua questão com cuidado e interpretando as cartas de forma clara e humana. Acredito que o tarô não diz o que vai acontecer, mas ajuda a entender o que está acontecendo — e quais possibilidades estão ao seu alcance.",
  imageAlt: "Foto de apresentação da taróloga",
  cta: "Falar pelo WhatsApp",
} as const;

export const howItWorks = {
  kicker: "Como funciona",
  heading: "Seu caminho até a leitura",
  steps: [
    {
      number: "01",
      title: "Escolha sua consulta",
      description:
        "Veja as quatro modalidades disponíveis e identifique qual delas faz mais sentido para o seu momento.",
    },
    {
      number: "02",
      title: "Entre em contato e agende",
      description:
        "Mande uma mensagem pelo WhatsApp com a consulta desejada. Vamos combinar o dia e o melhor horário para você.",
    },
    {
      number: "03",
      title: "Receba sua leitura",
      description:
        "A consulta é realizada online, com acolhimento e sigilo. Você recebe a leitura das cartas e pode tirar suas dúvidas ao longo do atendimento.",
    },
  ],
} as const;

export const testimonials = {
  kicker: "Depoimentos",
  heading: "O que dizem sobre as consultas",
  note:
    "Depoimentos demonstrativos. Esta seção deve ser substituída por depoimentos reais de clientes quando disponíveis.",
  cards: [
    {
      name: "Cliente demonstrativo",
      initials: "CD",
      role: "São Paulo, SP",
      rating: 5,
      text:
        "Uma leitura muito acolhedora e esclarecedora. Sai da consulta com mais clareza sobre o meu caminho.",
    },
    {
      name: "Cliente demonstrativo",
      initials: "CD",
      role: "Rio de Janeiro, RJ",
      rating: 5,
      text:
        "Atendimento humanizado e respeitoso. Recomendo para quem busca entender melhor o próprio momento.",
    },
    {
      name: "Cliente demonstrativo",
      initials: "CD",
      role: "Belo Horizonte, MG",
      rating: 5,
      text:
        "As cartas fizeram sentido com a minha realidade. Uma experiência de autoconhecimento valiosa.",
    },
  ],
} as const;

export const faq = {
  kicker: "Perguntas frequentes",
  heading: "Dúvidas comuns",
  items: [
    {
      q: "Como funciona uma consulta de tarô?",
      a:
        "A consulta é uma conversa acolhedora onde as cartas são interpretadas a partir da sua pergunta ou situação. Não há previsões absolutas: as cartas oferecem possibilidades e reflexões para o seu momento.",
    },
    {
      q: "Preciso ter experiência com tarô?",
      a:
        "Não. A consulta é aberta a qualquer pessoa, independentemente de conhecer ou não o tarô. A taróloga orienta cada etapa da leitura.",
    },
    {
      q: "Como faço para agendar?",
      a:
        "Basta enviar uma mensagem pelo WhatsApp informando a consulta desejada. Aprofissional retorna para combinar o dia e o horário.",
    },
    {
      q: "A consulta é online?",
      a:
        "Sim. Todas as consultas são realizadas online, permitindo que você participe de qualquer lugar com privacidade e conforto.",
    },
    {
      q: "Como funciona o pagamento?",
      a:
        "O pagamento é combinado diretamente com a profissional no momento do agendamento, podendo ser feito por PIX ou outro meio acordado entre vocês.",
    },
    {
      q: "Posso fazer mais de uma pergunta?",
      a:
        "Sim. Consultas mais longas, como a Consulta Completa, permitem explorar diferentes áreas. Já a consulta 'Uma Pergunta' é focada em uma questão específica.",
    },
  ],
} as const;

export const cta = {
  kicker: "Pronto para sua leitura?",
  heading: "Agende sua consulta pelo WhatsApp",
  subheading:
    "Fale diretamente com a profissional, tire suas dúvidas e escolha o melhor horário para a sua consulta.",
  cta: "Falar pelo WhatsApp",
} as const;

export const footer = {
  name: "Vem de Tarot",
  tagline:
    "Consultas de tarô online, acolhedoras e profissionais.",
  links: [
    { href: "#inicio", label: "Início" },
    { href: "#consultas", label: "Consultas" },
    { href: "#sobre", label: "Sobre" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#faq", label: "FAQ" },
  ],
  contactLabel: "Entre em contato",
  copyright:
    "© 2026 Vem de Tarot. Todos os direitos reservados. Conteúdo demonstrativo.",
} as const;
