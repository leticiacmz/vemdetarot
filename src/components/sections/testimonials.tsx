import { testimonials } from "@/data/content";

export const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 sm:mb-20 max-w-xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lilac-light text-purple-main text-xs font-medium border border-lavender/50">
            {testimonials.kicker}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-purple-deep mt-4 leading-tight">
            {testimonials.heading}
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed mt-4">
            {testimonials.note}
          </p>
        </div>
      </div>
    </section>
  );
};
