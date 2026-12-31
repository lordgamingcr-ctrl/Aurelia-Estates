import { SERVICES } from '../data/properties';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-[#0B192C] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-[#D4AF37] mb-2">
              Our Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight text-balance">
              Practical Property Guidance Across Every Deal
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
            Focused support for residential purchases, sales, rentals, land parcels, and commercial spaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {SERVICES.map((service) => (
            <div
              key={service.number}
              className="rounded-xl bg-[#10233D] border border-white/10 p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200 hover:border-[#D4AF37]/50"
            >
              <div>
                <span className="font-display text-2xl font-semibold text-[#D4AF37] tabular-nums">
                  {service.number}.
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white leading-snug">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
