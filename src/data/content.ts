/* ==========================================================================
   Vem de Tarot — Conteúdo textual da landing page
   Textos reais da profissional Rosana (Rô).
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
  headline: "E se você pudesse olhar para a sua situação por outro ângulo?",
  subheadline:
    "Amor, relacionamentos, trabalho, dinheiro, projetos pessoais, autoconhecimento… O tarot pode ser utilizado para investigar diferentes questões da sua vida, ajudar a compreender cenários e enxergar possibilidades que talvez ainda não tenham passado pela sua cabeça.",
  subheadlineSecond:
    "Nas minhas consultas, você encontra um espaço para explorar suas dúvidas e descobrir tudo o que as cartas podem revelar sobre os assuntos que despertam sua curiosidade.",
  primaryCta: "Falar pelo WhatsApp",
  secondaryCta: "Conhecer as consultas",
  imageAlt: "Composição de cartas de tarô com elementos místicos da identidade Vem de Tarot",
} as const;

export const consultationsSection = {
  kicker: "Consultas",
  heading: "Escolha a leitura certa para você",
  subheading:
    "Eu trabalho com três modalidades de atendimento: por pergunta avulsa, por tempo e tiragem fixa. Escolha a que faz mais sentido para o seu momento.",
  cta: "Conversar pelo WhatsApp",
} as const;

export const about = {
  kicker: "Sobre",
  heading: "Quem está por trás das cartas?",
  body: [
    "Oiiii! Meu nome é Rosana, mas você pode me chamar de Rô! Sou formada em Direito e, curiosamente, foi no ano da minha formação, em 2021, que comecei minha história com o tarot. Naquele ano, tive um sonho em que estava tirando cartas e, depois disso, resolvi comprar meu primeiro baralho. Comecei a estudar, praticar e fazer tiragens para pessoas próximas. Aos poucos, fui acompanhando situações que apareciam nas leituras se concretizarem, e aquilo despertou ainda mais meu interesse pelo tarot. Foi assim que comecei a trilhar esse caminho que me trouxe até aqui.",
    "Desde então, o estudo faz parte da minha rotina. Estou sempre aprendendo, conhecendo novas possibilidades de interpretação e aprofundando meus conhecimentos, porque acredito que nunca deixamos de aprender com o tarot. E essa relação com as cartas não fica restrita aos meus atendimentos. Também sou consulente, tiro tarot para mim e acompanho minhas próprias leituras. Vejo situações que apareceram nas cartas se desenrolarem na minha vida, e essas experiências também fazem parte da forma como enxergo e trabalho com o tarot.",
    "Sou uma pessoa muito empática e isso está presente na forma como realizo meus atendimentos. Gosto de ouvir, entender cada situação e acolher as pessoas que chegam até mim. Nas minhas consultas, não existe julgamento. Não importa qual seja a sua dúvida, o assunto ou a situação que você esteja vivendo, você terá liberdade para falar sobre isso.",
    "Também gosto de deixar claro que o meu trabalho não se limita às previsões. Sim, elas fazem parte das minhas leituras, mas acredito que o tarot pode oferecer muito mais. Meu objetivo é que você não saia de uma consulta apenas com respostas sobre o que pode acontecer, mas também com mais elementos para compreender o que está vivendo, enxergar possibilidades e encontrar direcionamentos para suas escolhas.",
  ],
  imageAlt: "Foto de Rosana (Rô), taróloga do Vem de Tarot, segurando uma carta de tarot",
  cta: "Falar pelo WhatsApp",
} as const;

export const instagramExplainer = {
  title: "Quer entender melhor como funciona uma consulta comigo?",
  description:
    "Preparei um conteúdo explicando um pouco mais sobre meu atendimento e como acontecem as leituras.",
  cta: "Entenda como funciona uma consulta",
  url: "https://www.instagram.com/p/DCXfdHISHKC/?lqvp=MW15d2Z3Mzk5NG0xMA%3D%3D",
} as const;

export const testimonials = {
  kicker: "Depoimentos",
  heading: "O que dizem sobre as consultas",
  note: "Em breve, experiências de quem já consultou comigo.",
  cards: [],
} as const;

export const faq = {
  kicker: "Perguntas frequentes",
  heading: "Dúvidas comuns",
  items: [
    {
      q: "Como funciona uma consulta de tarot?",
      a:
        "Antes de agendar, gosto de entender o que você está buscando, quais são suas dúvidas e o que deseja investigar. Assim, consigo avaliar se a modalidade de consulta escolhida realmente faz sentido para o seu momento e te orientar na escolha. Depois do agendamento, realizo a tiragem e envio as fotos das cartas acompanhadas de áudios com as interpretações.",
    },
    {
      q: "Preciso ter experiência com tarot?",
      a:
        "Não! Você não precisa conhecer as cartas ou ter qualquer experiência com tarô para fazer uma consulta. Eu conduzo todo o atendimento e explico as mensagens da tiragem para você.",
    },
    {
      q: "Como faço para agendar?",
      a:
        "É bem simples! Você pode agendar diretamente pelo link do WhatsApp disponível aqui no site ou me chamar pelo Direct do Instagram, no perfil <a href=\"https://www.instagram.com/vemdetarot/\" target=\"_blank\" rel=\"noopener noreferrer\" className=\"text-purple-main underline underline-offset-4 hover:text-purple-dark\">@vemdetarot</a>.",
    },
    {
      q: "A consulta é online?",
      a:
        "Sim! Todos os meus atendimentos são realizados online, por meio de fotos das cartas e áudios com as interpretações. Assim, você pode fazer sua consulta de onde estiver e ouvir os áudios novamente sempre que quiser.\n\nPara garantir seu agendamento é necessário pagar previamente. Seu horário somente é reservado com a confirmação do pagamento.",
    },
    {
      q: "Como funciona o pagamento?",
      a:
        "O pagamento é realizado antecipadamente e você pode escolher entre Pix, cartão de crédito ou PayPal. Para pagamentos com cartão de crédito ou PayPal, existe um acréscimo referente às taxas cobradas pelas administradoras.",
    },
    {
      q: "O tarot segue alguma religião?",
      a:
        "Não! O tarot não segue uma religião específica. É uma prática antiga, com sua própria estrutura e simbologia. Algumas pessoas escolhem trabalhar com o tarot em conjunto com suas crenças e práticas religiosas, mas isso não é uma necessidade.\n\nNas minhas consultas, não utilizo nenhuma vertente religiosa. O tarô tem suas próprias cartas, símbolos e significados, e é a partir deles que conduzo minhas interpretações.",
    },
    {
      q: "O tarot prevê o futuro?",
      a:
        "Sim! O tarot tem a capacidade de trazer previsões e mostrar tendências sobre situações futuras. Mas é importante entender que uma previsão não é uma sentença. Dependendo da situação, existem caminhos que podem mudar de acordo com as escolhas, atitudes e acontecimentos ao longo do tempo.\n\nQuando uma leitura aponta essa possibilidade de mudança, eu sempre deixo isso claro durante a consulta. Inclusive, explico o que pode ser feito, o que é importante evitar e quais atitudes podem ajudar a mudar aquele cenário ou até mesmo favorecer que aquilo que apareceu nas cartas se concretize.\n\nAfinal, mais do que saber o que pode acontecer, acredito que também é importante entender o que podemos fazer diante disso.",
    },
    {
      q: "Posso fazer uma consulta mesmo sem ter algo específico para perguntar?",
      a:
        "Se você já está pensando em fazer uma consulta de tarô, provavelmente existe alguma questão que despertou sua curiosidade ou alguma situação que gostaria de entender melhor. Minha sugestão é que você vá direto ao que deseja saber!\n\nGosto de trabalhar com perguntas e questões específicas porque assim conseguimos aproveitar melhor a consulta e investigar aquilo que realmente importa para você. Dessa forma, você aproveita melhor seu tempo e seu investimento, sem fazer uma leitura sem direção.",
    },
    {
      q: "Tem algo que você não vê no tarot?",
      a:
        "Sim! Existem alguns assuntos que não atendo nas minhas consultas. Não realizo tiragens sobre morte ou para investigar se uma pessoa está grávida.\n\nTambém não faço previsões sobre o resultado de cirurgias ou tratamentos de saúde, como saber se uma cirurgia vai dar certo ou se determinado tratamento terá sucesso. São questões muito delicadas e por isso prefiro não utilizar o tarot para esse tipo de resposta.\n\nIsso não significa que não seja possível conversar sobre saúde em uma consulta. Posso, por exemplo, investigar como tende a ser o processo de um tratamento ou se existem possíveis efeitos colaterais apontados pelas cartas. O que não faço é substituir uma avaliação médica ou usar o tarô para determinar resultados de procedimentos e tratamentos.",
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
  tagline: "Consultas de tarô online, acolhedoras e profissionais.",
  links: [
    { href: "#inicio", label: "Início" },
    { href: "#consultas", label: "Consultas" },
    { href: "#sobre", label: "Sobre" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#faq", label: "FAQ" },
  ],
  contactLabel: "Entre em contato",
  copyright: "© 2026 Vem de Tarot. Todos os direitos reservados.",
} as const;
