import { testimonials } from "@/data/content";
import { Star } from "lucide-react";

export const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lilac-light text-purple-main text-xs font-medium border border-lavender/50">
            {testimonials.kicker}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-purple-deep mt-4 leading-tight">
            {testimonials.heading}
          </h2>
          <p className="text-xs text-slate-500 uppercase tracking-wider font-medium mt-3">
            {testimonials.note}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.cards.map((card) => (
            <article
              key={card.initials + card.role}
              className="p-6 sm:p-8 rounded-2xl bg-lilac-light/40 border border-lilac-light/50 shadow-card"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-purple-main flex items-center justify-center text-white text-xs font-serif font-bold shadow-soft">
                  {card.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-purple-deep">
                    {card.name}
                  </p>
                  <p className="text-xs text-slate-500">{card.role}</p>
                </div>
              </div>
              <div className="flex text-gold-soft mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i <= card.rating ? "fill-current" : "text-lavender"}`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-slate-700 text-sm leading-relaxed italic">
                “{card.text}”
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
