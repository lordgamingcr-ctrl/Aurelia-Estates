export enum ListingIntent {
  Buy = 'Buy',
  Rent = 'Rent',
}

export enum PropertyType {
  LuxuryVilla = 'Luxury Villa',
  Apartment = 'Apartment / Flat',
  IndependentHouse = 'Independent House',
  Commercial = 'Commercial Space',
  ResidentialPlot = 'Residential Plot',
  AgriculturalLand = 'Agricultural Land',
}

export interface Property {
  id: string;
  title: string;
  location: string;
  areaLabel: string;
  fullLocation: string;
  priceLabel: string;
  priceNote: string;
  intent: ListingIntent;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  size: string;
  shortDescription: string;
  description: string;
  images: string[];
  features: string[];
  nearbyFacilities: string[];
  featured?: boolean;
}

export interface CategoryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  filterIntent?: ListingIntent | 'All';
  filterType?: PropertyType | 'All';
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  context: string;
  quote: string;
}

export interface SearchFilters {
  location: string;
  propertyType: PropertyType | 'All';
  intent: ListingIntent | 'All';
}
