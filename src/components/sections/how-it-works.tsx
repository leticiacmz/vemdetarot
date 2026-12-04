
import Image from "next/image";
import { SectionWave } from "@/components/ui/section-wave";

const howItWorks = {
  kicker: "Como funciona",
  heading: "Siga seu caminho até a leitura",
  steps: [
    {
      number: "1",
      title: "Escolha sua consulta",
      description:
        "Veja as três modalidades disponíveis e identifique qual delas faz mais sentido para o seu momento.",
    },
    {
      number: "2",
      title: "Entre em contato e agende",
      description:
        "Mande uma mensagem pelo WhatsApp com a consulta desejada. Vamos combinar o dia e o melhor horário para você.",
    },
    {
      number: "3",
      title: "Receba sua leitura",
      description:
        "Consulta realizada online. Você recebe as fotos das cartas e áudios com as interpretações.",
    },
  ],
} as const;

export const HowItWorks = () => {
  return (
    <section
      id="como-funciona"
      className="relative py-10 sm:py-14 pb-14 sm:pb-18 bg-bg-light"
    >
      <Image
        src="/images/brand/sol.png"
        alt="Sol decorativo"
        width={256}
        height={256}
        className="pointer-events-none absolute -right-3 top-1 z-0 w-20 opacity-25 sm:right-5 sm:w-24"
      />

      {/* Elementos decorativos de fundo - estrelas, brilhos e ramos ornamentais */}
      <svg 
        className="como-funciona-bg-accent" 
        viewBox="0 0 400 400" 
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ width: "100%", height: "100%" }}
      >
        {/* Caminho ornamental principal - curva orgânica suave */}
        <path
          d="M 30 200 Q 100 120, 200 200 Q 300 280, 370 200"
          fill="none"
          stroke="#6D35B5"
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray="6 10"
          opacity="0.4"
        />
        {/* Segundo caminho ornamental - espelhado e mais sutil */}
        <path
          d="M 30 180 Q 100 240, 200 180 Q 300 100, 370 180"
          fill="none"
          stroke="#9A72D0"
          strokeWidth="0.8"
          strokeLinecap="round"
          strokeDasharray="4 8"
          opacity="0.25"
        />
        {/* Ramos ornamentais - canto superior esquerdo */}
        <g stroke="#6D35B5" strokeWidth="0.7" fill="none" opacity="0.3" strokeLinecap="round">
          <path d="M 40 60 Q 55 45, 70 55 Q 85 65, 100 50" />
          <path d="M 50 75 Q 65 65, 80 75 Q 95 85, 110 70" />
        </g>
        {/* Ramos ornamentais - canto inferior direito */}
        <g stroke="#9A72D0" strokeWidth="0.7" fill="none" opacity="0.25" strokeLinecap="round">
          <path d="M 300 340 Q 315 355, 330 345 Q 345 335, 360 350" />
          <path d="M 290 325 Q 305 335, 320 325 Q 335 315, 350 330" />
        </g>
        {/* Estrelas e pontos de brilho dispersos */}
        <g fill="#D7B875" opacity="0.6">
          <circle cx="80" cy="80" r="1.5" />
          <circle cx="320" cy="120" r="1" />
          <circle cx="60" cy="280" r="1.2" />
          <circle cx="340" cy="320" r="1" />
          <circle cx="150" cy="60" r="1.5" />
          <circle cx="250" cy="40" r="1" />
          <circle cx="380" cy="280" r="1.2" />
          <circle cx="20" cy="200" r="1" />
        </g>
        {/* Brilhos difusos (círculos maiores com opacidade baixa) */}
        <g fill="#D7B875" opacity="0.15">
          <circle cx="100" cy="100" r="8" />
          <circle cx="300" cy="300" r="6" />
          <circle cx="150" cy="300" r="5" />
          <circle cx="350" cy="150" r="7" />
        </g>
        {/* Pequenas estrelas de 4 pontas */}
        <g fill="#D7B875" opacity="0.5">
          <polygon points="120,50 122,55 127,55 123,58 124,63 120,61 116,63 117,58 113,55 118,55" />
          <polygon points="280,90 281,93 284,93 282,95 283,98 280,97 277,98 278,95 276,93 279,93" />
          <polygon points="350,350 351,353 354,353 352,355 353,358 350,357 247,358 248,355 246,353 249,353" />
        </g>
        {/* Detalhes de brilho no caminho principal */}
        <circle cx="200" cy="200" r="2" fill="#D7B875" opacity="0.6" />
      </svg>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-9 sm:mb-11">
          <div
            className="consultation-section-kicker"
            style={{ color: "#7650A8" }}
          >
            <span
              className="consultation-section-symbol"
              aria-hidden="true"
              style={{ color: "#9A72D0" }}
            >
              6
            </span>
            <span>{howItWorks.kicker}</span>
          </div>

          <h2 className="consultation-section-heading font-title text-title-lg sm:text-title-xl text-purple-deep leading-snug mt-4">
            {howItWorks.heading}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-5 max-w-6xl mx-auto">
          {howItWorks.steps.map((step) => (
            <article
              key={step.number}
              className="relative flex flex-col p-4 sm:p-6 rounded-2xl bg-white border border-lilac-light/60 shadow-card overflow-hidden how-step-card"
            >
              <div className="relative z-10 w-full max-w-[32ch] mx-auto px-4">
                <span
                  className="how-step-number inline-flex items-baseline gap-2 text-purple-main mb-3"
                  aria-hidden="true"
                >
                  <span className="font-body text-body-lg">{step.number}</span>
                  <span className="font-title text-title-lg">3</span>
                </span>

                <h3 className="font-title text-title-sm sm:text-title-base text-purple-deep leading-snug mb-2 text-left">
                  {step.title}
                </h3>

                <p className="text-body-xs sm:text-body-sm text-slate-700 leading-relaxed text-left">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <SectionWave fill="#FFFFFF" />
    </section>
  );
};
