import { ArrowUpRight, MapPin, RotateCcw } from 'lucide-react';
import { ListingIntent, Property, SearchFilters } from '../types/property';
import { buildPropertyWhatsAppUrl } from '../constants/contact';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SmartImage } from './SmartImage';

interface FeaturedPropertiesProps {
  properties: Property[];
  filters: SearchFilters;
  onChangeIntent: (intent: ListingIntent | 'All') => void;
  onResetFilters: () => void;
  onSelectProperty: (property: Property) => void;
}

const INTENT_TABS: Array<{ label: string; value: ListingIntent | 'All' }> = [
  { label: 'All Listings', value: 'All' },
  { label: 'Buy Property', value: ListingIntent.Buy },
  { label: 'Rent Property', value: ListingIntent.Rent },
];

export function FeaturedProperties({
  properties,
  filters,
  onChangeIntent,
  onResetFilters,
  onSelectProperty,
}: FeaturedPropertiesProps) {
  const hasActiveFilter =
    filters.location.trim().length > 0 ||
    filters.propertyType !== 'All' ||
    filters.intent !== 'All';

  return (
    <section id="properties" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Segmented Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#8F6B14] mb-2">
              Illustrative Demonstration Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B192C] tracking-tight text-balance">
              Featured Properties
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Sample listings below are illustrative demonstration entries rather than verified real-time inventory. Call or WhatsApp 9045967475 for current options.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter listings by Buy or Rent"
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
          >
            {INTENT_TABS.map((tab) => {
              const active = filters.intent === tab.value;
              return (
                <button
                  key={tab.value}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onChangeIntent(tab.value)}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer min-h-[38px] ${
                    active
                      ? 'bg-[#0B192C] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#0B192C]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active filter summary line (quiet unboxed text, zero pill clutter) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-slate-200 text-sm text-slate-600">
          <p className="tabular-nums">
            Showing <span className="font-semibold text-[#0B192C]">{properties.length}</span>{' '}
            {properties.length === 1 ? 'illustrative property' : 'illustrative properties'}
            {filters.propertyType !== 'All' && (
              <>
                <span aria-hidden="true"> · </span>
                <span>{filters.propertyType}</span>
              </>
            )}
            {filters.location.trim().length > 0 && (
              <>
                <span aria-hidden="true"> · </span>
                <span>Matching &ldquo;{filters.location.trim()}&rdquo;</span>
              </>
            )}
          </p>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8F6B14] hover:text-[#0B192C] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {/* Empty State */}
        {properties.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-10 sm:p-14 text-center max-w-2xl mx-auto">
            <h3 className="font-display text-2xl font-semibold text-[#0B192C]">
              No matching demonstration properties
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Try clearing your search filters to view all sample listings, or message us directly on WhatsApp with your preferred location and budget.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="px-5 py-2.5 rounded-lg bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#162d4b] transition-colors cursor-pointer"
              >
                Show All Listings
              </button>
            </div>
          </div>
        ) : (
          /* Listing Card Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {properties.map((property) => {
              const specs: string[] = [property.type];
              if (property.bedrooms > 0) specs.push(`${property.bedrooms} Beds`);
              if (property.bathrooms > 0) specs.push(`${property.bathrooms} Baths`);
              specs.push(property.size);

              return (
                <article
                  key={property.id}
                  className="group flex flex-col bg-white rounded-xl border border-slate-200/90 overflow-hidden transition-shadow duration-200 hover:shadow-xl hover:shadow-slate-900/5"
                >
                  {/* Image container */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <SmartImage
                      src={property.images[0]}
                      alt={`${property.title} in ${property.location}`}
                      fallbackTitle={property.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B192C]/65 to-transparent"
                    />
                    <span className="absolute bottom-3 left-4 text-xs font-semibold tracking-wide text-white">
                      {property.intent === ListingIntent.Buy ? 'For Sale' : 'For Rent'} · Demo Listing
                    </span>
                  </div>

                  {/* Card body */}
                  <div className="flex flex-col flex-1 p-5 sm:p-6">
                    {/* Price & Location */}
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-xl font-semibold text-[#0B192C] tabular-nums">
                        {property.priceLabel}
                      </p>
                      <p className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 truncate">
                        <MapPin className="w-3.5 h-3.5 shrink-0 text-[#B88C21]" />
                        <span className="truncate">{property.location}</span>
                      </p>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#0B192C] leading-snug">
                      {property.title}
                    </h3>

                    {/* Unboxed clean metadata row with dot separators */}
                    <p className="mt-2 text-xs text-slate-500 tabular-nums leading-relaxed">
                      {specs.join(' · ')}
                    </p>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-2 flex-1">
                      {property.shortDescription}
                    </p>

                    {/* Action row */}
                    <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectProperty(property)}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#0B192C] text-white text-xs sm:text-sm font-semibold hover:bg-[#162d4b] transition-colors duration-150 cursor-pointer whitespace-nowrap min-h-[42px]"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </button>

                      <a
                        href={buildPropertyWhatsAppUrl(
                          property.title,
                          property.location,
                          property.priceLabel
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#EBF9F0] text-[#116431] border border-[#BEE5CB] text-xs sm:text-sm font-semibold hover:bg-[#25D366] hover:text-[#052310] hover:border-[#25D366] transition-colors duration-150 whitespace-nowrap min-h-[42px]"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
