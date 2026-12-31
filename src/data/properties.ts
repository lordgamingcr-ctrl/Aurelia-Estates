import heroLuxuryEstate from '../assets/images/hero_luxury_estate_1798711891064.jpg';
import propModernVilla from '../assets/images/prop_modern_villa_1798711893373.jpg';
import propSkylineApartment from '../assets/images/prop_skyline_apartment_1798711891631.jpg';
import propIndependentHouse from '../assets/images/prop_independent_house_1798711893408.jpg';
import propCommercialTower from '../assets/images/prop_commercial_tower_1798711892310.jpg';
import propResidentialPlot from '../assets/images/prop_residential_plot_1798711892337.jpg';
import {
  CategoryItem,
  ListingIntent,
  Property,
  PropertyType,
  ServiceItem,
  TestimonialItem,
} from '../types/property';

export const HERO_IMAGE = heroLuxuryEstate;

export const PROPERTIES: Property[] = [
  {
    id: 'solaris-courtyard-villa',
    title: 'Solaris Courtyard Villa',
    location: 'Greenwood Enclave',
    areaLabel: 'North Sector',
    fullLocation: 'Plot 14, Greenwood Enclave, North Sector (Illustrative Address)',
    priceLabel: '₹4.85 Cr',
    priceNote: 'Illustrative demo price',
    intent: ListingIntent.Buy,
    type: PropertyType.LuxuryVilla,
    bedrooms: 5,
    bathrooms: 6,
    size: '4,650 sq. ft.',
    shortDescription:
      'Contemporary white limestone and teak residence featuring a private lap pool, double-height living salon, and walled courtyard garden.',
    description:
      'Designed around natural daylight and indoor-outdoor living, this illustrative five-bedroom villa pairs travertine terraces with warm timber ceilings. Includes a spacious family lounge, modular kitchen with utility suite, private home office, landscaped perimeter garden, and covered parking for three vehicles.',
    images: [propModernVilla, heroLuxuryEstate, propSkylineApartment],
    features: [
      'Private temperature-controlled lap pool',
      'Landscaped courtyard garden and deck',
      'Modular kitchen with pantry and utility room',
      'Covered parking bay for three cars',
      'Dedicated study and staff quarters',
      'Wide floor-to-ceiling sliding glazing',
    ],
    nearbyFacilities: [
      'International School (approx. 8 min drive)',
      'City Multispecialty Hospital (approx. 12 min drive)',
      'Neighborhood Golf & Club Pavilion (approx. 6 min drive)',
      'Arterial Highway Junction (approx. 10 min drive)',
    ],
    featured: true,
  },
  {
    id: 'aurelia-sky-residence',
    title: 'The Horizon Sky Apartment',
    location: 'Central Boulevard',
    areaLabel: 'Financial District',
    fullLocation: 'Tower B, Level 21, Central Boulevard (Illustrative Address)',
    priceLabel: '₹2.35 Cr',
    priceNote: 'Illustrative demo price',
    intent: ListingIntent.Buy,
    type: PropertyType.Apartment,
    bedrooms: 3,
    bathrooms: 4,
    size: '2,480 sq. ft.',
    shortDescription:
      'Elevated three-bedroom corner apartment offering panoramic evening skyline views, marble flooring, and generous dining terrace.',
    description:
      'Set on a quiet upper floor overlooking the skyline, this illustrative corner apartment welcomes abundant cross-ventilation and sunset light. It provides an open-plan living and dining hall, three en-suite bedrooms, powder room, balcony terrace, and access to resident amenities.',
    images: [propSkylineApartment, propModernVilla, heroLuxuryEstate],
    features: [
      'Corner layout with floor-to-ceiling windows',
      'Cream marble living and dining flooring',
      'Three spacious en-suite bedrooms',
      'Private recessed viewing balcony',
      'Reserved basement parking (2 bays)',
      '24-hour gated tower access and lifts',
    ],
    nearbyFacilities: [
      'Metro Station Corridor (approx. 5 min walk)',
      'Premium Retail Promenade (approx. 4 min walk)',
      'Business Park Offices (approx. 10 min drive)',
      'Central Botanical Park (approx. 7 min drive)',
    ],
    featured: true,
  },
  {
    id: 'meridian-independent-house',
    title: 'Meridian Stone Residence',
    location: 'Maple Avenue',
    areaLabel: 'West Park',
    fullLocation: 'House 28, Maple Avenue, West Park (Illustrative Address)',
    priceLabel: '₹3.40 Cr',
    priceNote: 'Illustrative demo price',
    intent: ListingIntent.Buy,
    type: PropertyType.IndependentHouse,
    bedrooms: 4,
    bathrooms: 4,
    size: '3,200 sq. ft.',
    shortDescription:
      'Two-story independent family home with natural stone elevation, paved driveway, manicured front lawn, and upper sit-out balcony.',
    description:
      'A serene standalone home tailored for multi-generational living in a quiet tree-lined lane. The ground level centers on a formal drawing room, dining area, and guest bedroom, while the upper floor hosts three bedrooms, a family lounge, and an airy wrought-iron terrace balcony.',
    images: [propIndependentHouse, propModernVilla, propSkylineApartment],
    features: [
      'Freehold independent two-story plot',
      'Natural stone and neutral plaster elevation',
      'Private paved driveway with lawn frontage',
      'Upper floor sit-out balcony overlooking trees',
      'Dual kitchen preparation zones',
      'Rainwater harvesting and solar-ready roof',
    ],
    nearbyFacilities: [
      'Community Park & Jogging Track (approx. 3 min walk)',
      'Local High Street Market (approx. 6 min drive)',
      'Primary & Senior Schools (approx. 7 min drive)',
      'District Healthcare Center (approx. 9 min drive)',
    ],
    featured: true,
  },
  {
    id: 'bronze-pavilion-commercial',
    title: 'Bronze Pavilion Retail & Office',
    location: 'Heritage Square',
    areaLabel: 'Commercial Hub',
    fullLocation: 'Ground & First Level, Heritage Square (Illustrative Address)',
    priceLabel: '₹1.95 L / mo',
    priceNote: 'Illustrative monthly rent',
    intent: ListingIntent.Rent,
    type: PropertyType.Commercial,
    bedrooms: 0,
    bathrooms: 2,
    size: '1,850 sq. ft.',
    shortDescription:
      'High-visibility corner commercial suite with double-height bronze glass frontage opening directly onto a wide pedestrian promenade.',
    description:
      'An ideal illustrative address for boutique retail, design studios, clinics, or executive consultancy offices. Located on a broad sunlit plaza with ample visitor parking, clean open-span floor plates, dedicated pantry space, and modern HVAC provisions.',
    images: [propCommercialTower, propSkylineApartment],
    features: [
      'Prominent glass corner storefront visibility',
      'Column-free adaptable interior layout',
      'Wide pedestrian promenade frontage',
      'Surface and basement visitor parking',
      'Dedicated electrical load & power backup provision',
      'Two internal washrooms and pantry corner',
    ],
    nearbyFacilities: [
      'Main Ring Road Access (approx. 4 min drive)',
      'Banking & Financial Street (approx. 2 min walk)',
      'Rapid Transit Stop (approx. 6 min walk)',
      'Hospitality & Dining District (approx. 3 min walk)',
    ],
    featured: true,
  },
  {
    id: 'crescent-greens-plot',
    title: 'Crescent Greens Residential Plot',
    location: 'Oakridge Layout',
    areaLabel: 'South Corridor',
    fullLocation: 'Parcel 42, Oakridge Gated Layout (Illustrative Address)',
    priceLabel: '₹1.25 Cr',
    priceNote: 'Illustrative demo price',
    intent: ListingIntent.Buy,
    type: PropertyType.ResidentialPlot,
    bedrooms: 0,
    bathrooms: 0,
    size: '2,700 sq. ft.',
    shortDescription:
      'Ready-to-plan rectangular corner plot inside a tree-lined gated enclave with paved avenues and landscaped central park.',
    description:
      'An illustrative freehold building plot positioned cleanly along a quiet curved avenue overlooking landscaped lawns and water feature. Underground utility conduits, street lighting, boundary stone demarcation, and wide approach roads support smooth future home construction.',
    images: [propResidentialPlot, propIndependentHouse],
    features: [
      'East-facing rectangular buildable parcel',
      'Wide tree-lined paved internal boulevard',
      'Gated entry perimeter with boundary walls',
      'Adjacent to landscaped central community park',
      'Underground power and drainage conduit provisions',
      'Clear plot demarcation stones in place',
    ],
    nearbyFacilities: [
      'Upcoming Expressway Interchange (approx. 9 min drive)',
      'Neighborhood Convenience Retail (approx. 5 min drive)',
      'Educational Campus Belt (approx. 14 min drive)',
      'Regional Airport Corridor (approx. 25 min drive)',
    ],
    featured: true,
  },
  {
    id: 'twilight-crest-villa-rent',
    title: 'Crestline Dusk Residence',
    location: 'Ridgeview Terrace',
    areaLabel: 'Hillside Precinct',
    fullLocation: 'Villa 7, Ridgeview Terrace (Illustrative Address)',
    priceLabel: '₹1.60 L / mo',
    priceNote: 'Illustrative monthly rent',
    intent: ListingIntent.Rent,
    type: PropertyType.LuxuryVilla,
    bedrooms: 4,
    bathrooms: 5,
    size: '4,100 sq. ft.',
    shortDescription:
      'Executive twilight villa available for long-term residential lease with infinity pool deck, expansive glazing, and private outdoor lounge.',
    description:
      'Crafted for discerning corporate or family tenants seeking space and privacy. This illustrative leased villa features floor-to-ceiling glass walls opening toward an evening-lit pool terrace, formal dining pavilion, four spacious suites, and quiet landscaped grounds.',
    images: [heroLuxuryEstate, propModernVilla, propSkylineApartment],
    features: [
      'Semi-furnished executive leasing configuration',
      'Expansive poolside patio and shaded pergola',
      'Four bedroom suites with walk-in closets',
      'Formal dining salon and lounge area',
      'Covered parking for two large SUVs',
      'Separate service entrance and caretaker room',
    ],
    nearbyFacilities: [
      'Diplomatic & Corporate Enclave (approx. 12 min drive)',
      'Private Wellness & Tennis Club (approx. 6 min drive)',
      'Specialty Grocery & Bakeries (approx. 8 min drive)',
      'Premier International Schools (approx. 10 min drive)',
    ],
    featured: true,
  },
  {
    id: 'cobalt-park-flat-rent',
    title: 'Cobalt Terrace Apartment',
    location: 'Central Boulevard',
    areaLabel: 'Midtown West',
    fullLocation: 'Residence 904, Cobalt Tower (Illustrative Address)',
    priceLabel: '₹68,000 / mo',
    priceNote: 'Illustrative monthly rent',
    intent: ListingIntent.Rent,
    type: PropertyType.Apartment,
    bedrooms: 2,
    bathrooms: 2,
    size: '1,420 sq. ft.',
    shortDescription:
      'Bright modern two-bedroom rental apartment with skyline glazing, generous living room, and effortless access to central transit.',
    description:
      'A well-proportioned urban rental ideal for working professionals or small families. Features neutral flooring, airy kitchen cabinetry, abundant daylight, two serene bedrooms with built-in wardrobes, and quick elevator access to parking and landscaped podium gardens.',
    images: [propSkylineApartment, propCommercialTower],
    features: [
      'Two sunlit bedrooms with built-in wardrobes',
      'Open living-dining layout with city outlook',
      'Modern fitted kitchen cabinetry',
      'Dedicated covered parking bay',
      'High-speed lifts and intercom entry',
      'Podium courtyard and seating lawn',
    ],
    nearbyFacilities: [
      'City Metro Station (approx. 4 min walk)',
      'Cafes & Daily Essentials (approx. 3 min walk)',
      'Midtown Tech Offices (approx. 8 min drive)',
      'General Hospital (approx. 10 min drive)',
    ],
  },
  {
    id: 'horizon-office-floor',
    title: 'Horizon Executive Office Suite',
    location: 'Heritage Square',
    areaLabel: 'Commercial Hub',
    fullLocation: 'Level 3, Axis Commercial Block (Illustrative Address)',
    priceLabel: '₹2.90 Cr',
    priceNote: 'Illustrative demo price',
    intent: ListingIntent.Buy,
    type: PropertyType.Commercial,
    bedrooms: 0,
    bathrooms: 3,
    size: '2,850 sq. ft.',
    shortDescription:
      'Ownable third-floor commercial office suite featuring wraparound acoustic glazing, balcony breakouts, and sleek corporate lobby access.',
    description:
      'Designed for growing practices, legal firms, architecture studios, or regional corporate offices seeking long-term ownership. Offers high ceiling clearance, abundant natural daylight along three sides, private balcony breakout zones, and reserved executive parking.',
    images: [propCommercialTower, propIndependentHouse],
    features: [
      'Corner floor plate with natural daylight',
      'Dedicated client reception lobby area',
      'Two cantilevered balcony breakout decks',
      'Three allocated parking spaces',
      'Central air-conditioning shaft readiness',
      'Elevator access straight from basement',
    ],
    nearbyFacilities: [
      'Central Business District (approx. 5 min drive)',
      'Convention & Hotel Zone (approx. 7 min drive)',
      'Major Bank Branches (approx. 2 min walk)',
      'Public Transit Hub (approx. 6 min walk)',
    ],
  },
  {
    id: 'meadow-acre-land',
    title: 'Meadow Valley Agricultural Land',
    location: 'Riverbend Road',
    areaLabel: 'Greenbelt Outskirts',
    fullLocation: 'Survey Block 19, Riverbend Road (Illustrative Address)',
    priceLabel: '₹95 L',
    priceNote: 'Illustrative demo price',
    intent: ListingIntent.Buy,
    type: PropertyType.AgriculturalLand,
    bedrooms: 0,
    bathrooms: 0,
    size: '1.5 Acres',
    shortDescription:
      'Fertile level agricultural parcel bordered by mature greenery with clear approach road access for farming, orchard, or estate retreat.',
    description:
      'Located along the tranquil greenbelt corridor just beyond city sprawl, this illustrative land parcel offers level terrain, clean boundary frontage, natural tree cover, and dependable road connectivity suited for agricultural cultivation or long-horizon land holding.',
    images: [propResidentialPlot, propModernVilla],
    features: [
      'Generous 1.5-acre contiguous level parcel',
      'Wide rural approach road connectivity',
      'Natural mature tree perimeter buffer',
      'Suited for orchard, organic farming, or land banking',
      'Clear perimeter demarcation markers',
      'Quiet greenbelt surroundings away from traffic',
    ],
    nearbyFacilities: [
      'Regional State Highway (approx. 7 min drive)',
      'Agricultural Supply Market (approx. 12 min drive)',
      'Nearest Township & Pharmacy (approx. 15 min drive)',
      'Fuel & Highway Services (approx. 9 min drive)',
    ],
  },
];

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'cat-buy',
    title: 'Buy Property',
    subtitle: 'Homes, villas, commercial spaces & land for ownership',
    image: propIndependentHouse,
    filterIntent: ListingIntent.Buy,
    filterType: 'All',
  },
  {
    id: 'cat-rent',
    title: 'Rent Property',
    subtitle: 'Ready apartments, executive villas & retail leases',
    image: propSkylineApartment,
    filterIntent: ListingIntent.Rent,
    filterType: 'All',
  },
  {
    id: 'cat-luxury',
    title: 'Luxury Homes',
    subtitle: 'Signature villas and curated architectural residences',
    image: propModernVilla,
    filterIntent: 'All',
    filterType: PropertyType.LuxuryVilla,
  },
  {
    id: 'cat-commercial',
    title: 'Commercial Properties',
    subtitle: 'High-street shops, showrooms & corporate office suites',
    image: propCommercialTower,
    filterIntent: 'All',
    filterType: PropertyType.Commercial,
  },
  {
    id: 'cat-plots',
    title: 'Residential Plots',
    subtitle: 'Gated community parcels & open freehold land options',
    image: propResidentialPlot,
    filterIntent: 'All',
    filterType: PropertyType.ResidentialPlot,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Property Buying Assistance',
    description:
      'Shortlisting suitable homes, plots, or commercial assets aligned with your budget, preferred locality, and timeline—followed by coordinated site visits.',
  },
  {
    number: '02',
    title: 'Property Selling Assistance',
    description:
      'Presenting your property clearly to genuine buyers with honest pricing guidance, structured viewings, and steady negotiation support.',
  },
  {
    number: '03',
    title: 'Property Rental Services',
    description:
      'Connecting landlords and prospective tenants for apartments, independent houses, villas, and retail leases with clear expectations.',
  },
  {
    number: '04',
    title: 'Commercial Property Deals',
    description:
      'Sourcing visible ground-floor shops, boutique showrooms, and adaptable office floors positioned for business accessibility and growth.',
  },
  {
    number: '05',
    title: 'Residential Property Deals',
    description:
      'Guiding families and individuals across apartments, independent houses, luxury villas, and residential plots across key neighborhoods.',
  },
  {
    number: '06',
    title: 'Property Consultation',
    description:
      'Straightforward local market insights, comparison notes, and step-by-step discussions before you commit to buying, selling, or leasing.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'demo-t-1',
    name: 'Sample Client A',
    context: 'Illustrative Homebuyer Review',
    quote:
      'This placeholder review demonstrates how client feedback will appear once Aurelia Estates adds verified testimonials from completed residential purchases.',
  },
  {
    id: 'demo-t-2',
    name: 'Sample Client B',
    context: 'Illustrative Property Seller Review',
    quote:
      'Reserved space for authentic seller remarks highlighting communication clarity, punctual site visits, and smooth coordination throughout the listing process.',
  },
  {
    id: 'demo-t-3',
    name: 'Sample Client C',
    context: 'Illustrative Commercial Lessee Review',
    quote:
      'Placeholder entry for future commercial tenant testimonials describing retail or office leasing assistance tailored to location and space needs.',
  },
];

export const ABOUT_PILLARS = [
  {
    title: 'Professional Service',
    detail: 'Structured viewing schedules, clear property comparisons, and attentive follow-through from first call to final discussion.',
  },
  {
    title: 'Customer Satisfaction',
    detail: 'Recommendations centered on your genuine space requirements, comfort, and budget rather than rushed decisions.',
  },
  {
    title: 'Transparent Communication',
    detail: 'Direct phone and WhatsApp updates with plain, honest answers regarding listing details, pricing expectations, and next steps.',
  },
  {
    title: 'Local Market Knowledge',
    detail: 'Grounded familiarity with residential enclaves, developing plot corridors, connectivity hubs, and commercial frontage streets.',
  },
];

export const UNIQUE_LOCATIONS: string[] = Array.from(
  new Set(PROPERTIES.map((item) => item.location))
).sort();
