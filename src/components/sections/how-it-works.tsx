import Image from "next/image";

const howItWorks = {
  kicker: "Como funciona",
  heading: "Seu caminho até a leitura",
  steps: [
    {
      number: "01",
      title: "Escolha sua consulta",
      description:
        "Veja as três modalidades disponíveis e identifique qual delas faz mais sentido para o seu momento.",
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
        "A consulta é realizada online, com acolhimento e sigilo. Você recebe as fotos das cartas e áudios com as interpretações.",
    },
  ],
} as const;

export const HowItWorks = () => {
  return (
    <section id="como-funciona" className="py-12 sm:py-16 bg-bg-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-purple-main text-xs font-body font-medium border border-lavender/60 shadow-soft">
            {howItWorks.kicker}
          </span>
          <h2 className="font-title text-title-2xl sm:text-title-3xl font-bold text-purple-deep leading-tight mt-3 tracking-tighter">
            {howItWorks.heading}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {howItWorks.steps.map((step, i) => (
            <article
              key={step.number}
              className="relative flex flex-col items-center text-center p-5 sm:p-7 rounded-2xl bg-white border border-lilac-light/60 shadow-card overflow-hidden"
            >
              {/* Decorative card image floating outside card */}
              <Image
                src={
                  i === 0
                    ? "/images/brand/carta-enforcado.png"
                    : i === 1
                    ? "/images/brand/carta-torre.png"
                    : "/images/brand/carta-justica.png"
                }
                alt={`Elemento decorativo passo ${step.number}`}
                className="absolute -top-6 -right-6 w-20 h-28 opacity-10 pointer-events-none illustration-hover"
                width={i === 0 ? 507 : i === 1 ? 433 : 433}
                height={i === 0 ? 793 : i === 1 ? 655 : 693}
                style={{ objectFit: "contain" }}
              />
              <div className="w-9 h-9 rounded-full bg-purple-main flex items-center justify-center text-white font-title text-base font-bold mb-3 shadow-mystic relative z-10">
                {step.number}
              </div>
              <h3 className="font-title text-title-base font-bold text-purple-deep leading-tight tracking-tighter mb-2">
                {step.title}
              </h3>
              <p className="text-body-sm text-slate-700 leading-relaxed">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
