import { FormEvent, useEffect, useState } from 'react';
import { ArrowDownRight, MapPin, Phone, Search } from 'lucide-react';
import { HERO_IMAGE, UNIQUE_LOCATIONS } from '../data/properties';
import { ListingIntent, PropertyType, SearchFilters } from '../types/property';
import { CONTACT } from '../constants/contact';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  activeFilters: SearchFilters;
  onSearch: (filters: SearchFilters) => void;
}

const PROPERTY_TYPE_OPTIONS: PropertyType[] = [
  PropertyType.LuxuryVilla,
  PropertyType.Apartment,
  PropertyType.IndependentHouse,
  PropertyType.Commercial,
  PropertyType.ResidentialPlot,
  PropertyType.AgriculturalLand,
];

export function HeroSection({ activeFilters, onSearch }: HeroSectionProps) {
  const [location, setLocation] = useState(activeFilters.location);
  const [propertyType, setPropertyType] = useState<PropertyType | 'All'>(
    activeFilters.propertyType
  );
  const [intent, setIntent] = useState<ListingIntent | 'All'>(activeFilters.intent);

  useEffect(() => {
    setLocation(activeFilters.location);
    setPropertyType(activeFilters.propertyType);
    setIntent(activeFilters.intent);
  }, [activeFilters.location, activeFilters.propertyType, activeFilters.intent]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSearch({ location, propertyType, intent });
    const target = document.getElementById('properties');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[680px] lg:min-h-[760px] flex flex-col justify-end pt-24 pb-10 sm:pb-14 lg:pb-16 overflow-hidden bg-[#0B192C]"
    >
      {/* Full-bleed twilight architectural image */}
      <div className="absolute inset-0">
        <SmartImage
          src={HERO_IMAGE}
          alt="Contemporary luxury villa estate illuminated at dusk with reflection pool"
          loading="eager"
          fallbackTitle="Aurelia Estates"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#06101E]/95 via-[#0B192C]/65 to-[#0B192C]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#06101E]/85 via-[#0B192C]/40 to-transparent"
        />
      </div>

      {/* Main hero content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#EFE1B1] tracking-wide mb-4">
            Aurelia Estates · Residential &amp; Commercial Advisory
          </p>
          <h1
            className="font-display text-white font-semibold tracking-tight leading-[1.06] text-balance"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            Find Your Perfect Property With Us
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
            Your trusted partner for buying, selling and renting properties.
          </p>

          {/* Three prominent action buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#properties"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#D4AF37] text-[#0B192C] text-sm font-semibold hover:bg-[#e2c255] transition-colors duration-150 whitespace-nowrap min-h-[46px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Explore Properties</span>
              <ArrowDownRight className="w-4 h-4 shrink-0" />
            </a>
            <a
              href={CONTACT.telHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white/12 backdrop-blur-sm border border-white/30 text-white text-sm font-semibold hover:bg-white/20 transition-colors duration-150 whitespace-nowrap min-h-[46px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call Now</span>
            </a>
            <a
              href={CONTACT.defaultWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#25D366] text-[#052310] text-sm font-semibold hover:bg-[#2ee071] transition-colors duration-150 whitespace-nowrap min-h-[46px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

        {/* Integrated Property Search Bar */}
        <form
          onSubmit={handleSubmit}
          aria-label="Property Search"
          className="mt-10 sm:mt-12 bg-white rounded-xl p-3 sm:p-4 shadow-2xl border border-slate-200/80"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.3fr_0.9fr_auto] gap-3 items-end">
            <div>
              <label
                htmlFor="hero-location"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Property Location
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="hero-location"
                  type="text"
                  list="aurelia-locations"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Any locality (e.g. Greenwood)"
                  className="w-full h-12 pl-10 pr-3 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B88C21] focus:border-[#B88C21]"
                />
                <datalist id="aurelia-locations">
                  {UNIQUE_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc} />
                  ))}
                </datalist>
              </div>
            </div>

            <div>
              <label
                htmlFor="hero-type"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Property Type
              </label>
              <select
                id="hero-type"
                value={propertyType}
                onChange={(e) =>
                  setPropertyType(e.target.value as PropertyType | 'All')
                }
                className="w-full h-12 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B88C21] focus:border-[#B88C21]"
              >
                <option value="All">All Property Types</option>
                {PROPERTY_TYPE_OPTIONS.map((typeOption) => (
                  <option key={typeOption} value={typeOption}>
                    {typeOption}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="hero-intent"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Buy / Rent
              </label>
              <select
                id="hero-intent"
                value={intent}
                onChange={(e) =>
                  setIntent(e.target.value as ListingIntent | 'All')
                }
                className="w-full h-12 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B88C21] focus:border-[#B88C21]"
              >
                <option value="All">Buy &amp; Rent</option>
                <option value={ListingIntent.Buy}>Buy</option>
                <option value={ListingIntent.Rent}>Rent</option>
              </select>
            </div>

            <button
              type="submit"
              className="h-12 px-7 rounded-lg bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#162d4b] transition-colors duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88C21]"
            >
              <Search className="w-4 h-4 shrink-0" />
              <span>Search</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
