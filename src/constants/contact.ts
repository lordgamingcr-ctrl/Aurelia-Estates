export const CONTACT = {
  brandName: 'Aurelia Estates',
  phoneRaw: '9045967475',
  phoneDisplay: '+91 90459 67475',
  telHref: 'tel:+919045967475',
  whatsappBase: 'https://wa.me/919045967475',
  defaultWhatsAppHref:
    'https://wa.me/919045967475?text=Hello%2C%20I%20am%20interested%20in%20your%20property%20listings.%20Please%20share%20more%20details.',
  placeholderAddress: 'Office Suite (Placeholder Location), Central Business District, New Delhi 110001',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Connaught%20Place%2C%20New%20Delhi%20110001&t=&z=14&ie=UTF8&iwloc=&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Connaught+Place,+New+Delhi+110001',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function buildPropertyWhatsAppUrl(
  propertyTitle: string,
  location: string,
  priceLabel: string
): string {
  return buildWhatsAppUrl(
    `Hello Aurelia Estates, I would like more details about "${propertyTitle}" in ${location} (listed at ${priceLabel}). Please share availability and next steps.`
  );
}
