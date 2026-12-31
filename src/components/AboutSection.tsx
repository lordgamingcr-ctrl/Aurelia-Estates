import { ABOUT_PILLARS, HERO_IMAGE } from '../data/properties';
import { SmartImage } from './SmartImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-[#F8FAFC] border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Editorial architectural visual */}
          <div className="lg:col-span-5">
            <div className="h-full min-h-[300px] sm:min-h-[380px] rounded-xl overflow-hidden bg-[#0B192C]">
              <SmartImage
                src={HERO_IMAGE}
                alt="Aurelia Estates residential advisory architecture showcase"
                fallbackTitle="Aurelia Estates"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Honest, grounded copy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wide text-[#8F6B14] mb-2">
              About Aurelia Estates
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#0B192C] tracking-tight leading-[1.12] text-balance">
              Your Trusted Real Estate Partner
            </h2>
            <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-2xl">
              Aurelia Estates helps individuals, families, and businesses discover suitable residential homes, luxury villas, commercial spaces, plots, and rental opportunities. Whether you are buying a residence, preparing to sell a property, or exploring local leasing options, our focus is straightforward assistance built around clear conversations.
            </p>
            <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
              We connect directly by phone and WhatsApp so every question is answered promptly, site visits are coordinated smoothly, and property decisions remain transparent from initial enquiry onward.
            </p>

            {/* Clean unboxed 2x2 pillar grid separated by hairline dividers */}
            <div className="mt-9 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {ABOUT_PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-display text-xl font-semibold text-[#0B192C]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
