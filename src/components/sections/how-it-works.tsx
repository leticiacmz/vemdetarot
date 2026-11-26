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
    <section id="como-funciona" className="py-20 sm:py-28 bg-bg-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-purple-main text-xs font-medium border border-lavender/60 shadow-soft">
            {howItWorks.kicker}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-purple-deep mt-4 leading-tight">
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
                className="absolute -top-16 -right-16 w-40 h-52 opacity-20 pointer-events-none"
                width={500}
                height={700}
                style={{ objectFit: "contain" }}
              />
              <div className="w-12 h-12 rounded-full bg-purple-main flex items-center justify-center text-white font-serif text-xl font-bold mb-6 shadow-mystic relative z-10">
                {step.number}
              </div>
              <h3 className="font-serif text-xl font-bold text-purple-deep mb-3 leading-tight">
                {step.title}
              </h3>
              <p className="text-slate-700 leading-relaxed">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
