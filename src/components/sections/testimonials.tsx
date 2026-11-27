import { testimonials } from "@/data/content";

export const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 sm:mb-16 max-w-xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lilac-light text-purple-main text-xs font-body font-medium border border-lavender/50">
            {testimonials.kicker}
          </span>
          <h2 className="font-title text-title-2xl sm:text-title-3xl font-bold text-purple-deep leading-tight tracking-tighter mt-4">
            {testimonials.heading}
          </h2>
          <p className="text-body-base text-slate-600 leading-relaxed mt-4">
            {testimonials.note}
          </p>
        </div>
      </div>
    </section>
  );
};
