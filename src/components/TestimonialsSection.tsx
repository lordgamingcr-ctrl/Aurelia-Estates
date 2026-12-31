import { TESTIMONIALS } from '../data/properties';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 bg-white border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-[#8F6B14] mb-2">
              Demonstration Placeholders
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B192C] tracking-tight text-balance">
              Client Feedback Showcase
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            These entries are sample placeholder cards for layout demonstration only and do not represent verified customer reviews.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7 flex flex-col justify-between"
            >
              <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-slate-200">
                <p className="font-display text-xl font-semibold text-[#0B192C]">
                  {item.name}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{item.context}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
