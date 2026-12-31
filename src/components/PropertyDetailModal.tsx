import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import { ListingIntent, Property } from '../types/property';
import { CONTACT, buildPropertyWhatsAppUrl } from '../constants/contact';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SmartImage } from './SmartImage';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
}

export function PropertyDetailModal({ property, onClose }: PropertyDetailModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [property?.id]);

  useEffect(() => {
    if (!property) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % property.images.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex(
          (prev) => (prev - 1 + property.images.length) % property.images.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [property, onClose]);

  if (!property) return null;

  const hasMultipleImages = property.images.length > 1;
  const whatsappUrl = buildPropertyWhatsAppUrl(
    property.title,
    property.location,
    property.priceLabel
  );

  const showPrev = () =>
    setActiveIndex(
      (prev) => (prev - 1 + property.images.length) % property.images.length
    );

  const showNext = () =>
    setActiveIndex((prev) => (prev + 1) % property.images.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-0 sm:p-6 bg-[#06101E]/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white sm:rounded-2xl overflow-hidden shadow-2xl my-0 sm:my-6 animate-modal-in max-h-none sm:max-h-[92vh] flex flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 sm:px-7 py-4 bg-white border-b border-slate-200">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#8F6B14]">
              {property.intent === ListingIntent.Buy ? 'For Sale' : 'For Rent'} · {property.type} · Illustrative Demo
            </p>
            <h2
              id="property-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#0B192C] leading-tight truncate"
            >
              {property.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close property details"
            className="w-10 h-10 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-[#0B192C] inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable details body */}
        <div className="overflow-y-auto">
          {/* Gallery */}
          <div className="bg-[#0B192C]">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden">
              <SmartImage
                src={property.images[activeIndex]}
                alt={`${property.title} gallery view ${activeIndex + 1}`}
                fallbackTitle={property.title}
                className="w-full h-full object-cover object-center"
              />

              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B192C]/70 text-white hover:bg-[#0B192C] inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B192C]/70 text-white hover:bg-[#0B192C] inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <span className="absolute bottom-3 right-4 px-2.5 py-1 rounded bg-[#0B192C]/80 text-white text-xs font-medium tabular-nums">
                    {activeIndex + 1} / {property.images.length}
                  </span>
                </>
              )}
            </div>

            {hasMultipleImages && (
              <div className="flex gap-2.5 p-3 sm:px-6 bg-[#081322] overflow-x-auto">
                {property.images.map((img, index) => (
                  <button
                    key={`${property.id}-thumb-${index}`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View photo ${index + 1}`}
                    className={`relative w-20 h-14 rounded-md overflow-hidden shrink-0 border-2 transition-opacity cursor-pointer ${
                      index === activeIndex
                        ? 'border-[#D4AF37] opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-90'
                    }`}
                  >
                    <SmartImage
                      src={img}
                      alt={`${property.title} thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-5 sm:p-7 space-y-7">
            {/* Price & Location Summary */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <p className="text-3xl font-semibold text-[#0B192C] tabular-nums">
                  {property.priceLabel}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{property.priceNote}</p>
              </div>
              <p className="inline-flex items-start gap-2 text-sm text-slate-600 max-w-md">
                <MapPin className="w-4 h-4 text-[#B88C21] mt-0.5 shrink-0" />
                <span>{property.fullLocation}</span>
              </p>
            </div>

            {/* Key Specs Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-6 border-b border-slate-200 tabular-nums">
              <div>
                <p className="text-xs text-slate-500">Property Type</p>
                <p className="text-sm font-semibold text-[#0B192C] mt-1">{property.type}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Area</p>
                <p className="text-sm font-semibold text-[#0B192C] mt-1">{property.size}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Bedrooms</p>
                <p className="text-sm font-semibold text-[#0B192C] mt-1">
                  {property.bedrooms > 0 ? `${property.bedrooms} Bedrooms` : 'Not Applicable'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Bathrooms</p>
                <p className="text-sm font-semibold text-[#0B192C] mt-1">
                  {property.bathrooms > 0 ? `${property.bathrooms} Bathrooms` : 'Not Applicable'}
                </p>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#0B192C] mb-2">
                Overview
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Features & Nearby Facilities */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#0B192C] mb-3">
                  Property Features
                </h3>
                <ul className="space-y-2.5">
                  {property.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Check className="w-4 h-4 text-[#8F6B14] mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-2xl font-semibold text-[#0B192C] mb-3">
                  Nearby Facilities
                </h3>
                <ul className="space-y-2.5">
                  {property.nearbyFacilities.map((facility) => (
                    <li
                      key={facility}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Compass className="w-4 h-4 text-[#0B192C] mt-0.5 shrink-0" />
                      <span>{facility}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact CTA Panel */}
            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#0B192C]">
                  Interested in this demonstration listing?
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Speak directly with Aurelia Estates on {CONTACT.phoneDisplay}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={CONTACT.telHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#162d4b] transition-colors whitespace-nowrap min-h-[46px]"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Contact Dealer</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#25D366] text-[#052310] text-sm font-semibold hover:bg-[#2ee071] transition-colors whitespace-nowrap min-h-[46px]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
