import { MapPin, Navigation } from 'lucide-react';
import { CONTACT } from '../constants/contact';

export function LocationSection() {
  return (
    <section
      id="location"
      className="py-16 sm:py-24 bg-white border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-[#8F6B14] mb-2">
              Office Location
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B192C] tracking-tight text-balance">
              Visit or Navigate to Our Office
            </h2>
            <p className="mt-2.5 inline-flex items-start gap-2 text-sm sm:text-base text-slate-600">
              <MapPin className="w-4 h-4 text-[#B88C21] mt-1 shrink-0" />
              <span>{CONTACT.placeholderAddress}</span>
            </p>
          </div>

          <a
            href={CONTACT.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#162d4b] transition-colors whitespace-nowrap self-start md:self-auto min-h-[44px]"
          >
            <Navigation className="w-4 h-4 shrink-0" />
            <span>Get Directions</span>
          </a>
        </div>

        <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-[340px] sm:h-[420px]">
          <iframe
            title="Aurelia Estates Placeholder Office Map Location"
            src={CONTACT.mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0"
            allowFullScreen
          />
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Map shows a placeholder central location until the final office address is supplied.
        </p>
      </div>
    </section>
  );
}
