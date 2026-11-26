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
    <section id="como-funciona" className="py-16 sm:py-24 bg-bg-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-purple-main text-xs font-medium border border-lavender/60 shadow-soft">
            {howItWorks.kicker}
          </span>
          <h2 className="font-display text-display-2xl sm:text-display-3xl font-semibold text-purple-deep leading-tight mt-4 tracking-tighter">
            {howItWorks.heading}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 sm:gap-12">
          {howItWorks.steps.map((step, i) => (
            <article
              key={step.number}
              className="flex flex-col items-center text-center p-6 sm:p-8 rounded-2xl bg-white border border-lilac-light/60 shadow-card relative overflow-hidden"
            >
              <Image
                src={
                  i === 0
                    ? "/images/brand/carta-enforcado.png"
                    : i === 1
                    ? "/images/brand/carta-torre.png"
                    : "/images/brand/carta-justica.png"
                }
                alt={`Elemento decorativo passo ${step.number}`}
                className="absolute -top-10 -right-10 w-28 h-36 opacity-15 pointer-events-none"
                width={i === 0 ? 507 : i === 1 ? 433 : 433}
                height={i === 0 ? 793 : i === 1 ? 655 : 693}
                style={{ objectFit: "contain" }}
              />
              <div className="w-10 h-10 rounded-full bg-purple-main flex items-center justify-center text-white font-serif text-lg font-bold mb-4 shadow-mystic relative z-10">
                {step.number}
              </div>
              <h3 className="font-display text-display-lg font-semibold text-purple-deep leading-tight tracking-tighter mb-3">
                {step.title}
              </h3>
              <p className="text-slate-700 text-sm leading-relaxed">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
