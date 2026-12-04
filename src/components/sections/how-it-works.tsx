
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
          {howItWorks.steps.map((step, i) => (
            <article
              key={step.number}
              className="relative flex flex-col items-start p-4 sm:p-5 rounded-2xl bg-white border border-lilac-light/60 shadow-card overflow-hidden how-step-card"
            >
              <div className="how-step-art absolute right-0 bottom-0 z-0 w-[54px] h-[76px] overflow-hidden pointer-events-none">
                <Image
                  src={
                    i === 0
                      ? "/images/brand/carta-enforcado.png"
                      : i === 1
                      ? "/images/brand/carta-torre.png"
                      : "/images/brand/carta-justica.png"
                  }
                  alt=""
                  aria-hidden="true"
                  className="how-step-card-image"
                  width={i === 0 ? 507 : 433}
                  height={i === 0 ? 793 : i === 1 ? 655 : 693}
                />
              </div>

              <div className="relative z-10 w-full max-w-[32ch] pr-14">
                <span
                  className="how-step-number font-title text-purple-main mb-3 block"
                  aria-hidden="true"
                >
                  {step.number}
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
