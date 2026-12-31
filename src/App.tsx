import { useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CategoriesSection } from './components/CategoriesSection';
import { FeaturedProperties } from './components/FeaturedProperties';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { PROPERTIES } from './data/properties';
import {
  CategoryItem,
  ListingIntent,
  Property,
  SearchFilters,
} from './types/property';

const DEFAULT_FILTERS: SearchFilters = {
  location: '',
  propertyType: 'All',
  intent: 'All',
};

export default function App() {
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const filteredProperties = useMemo(() => {
    const query = filters.location.trim().toLowerCase();

    return PROPERTIES.filter((property) => {
      const matchesIntent =
        filters.intent === 'All' || property.intent === filters.intent;

      const matchesType =
        filters.propertyType === 'All' || property.type === filters.propertyType;

      const matchesLocation =
        query.length === 0 ||
        property.location.toLowerCase().includes(query) ||
        property.areaLabel.toLowerCase().includes(query) ||
        property.fullLocation.toLowerCase().includes(query) ||
        property.title.toLowerCase().includes(query);

      return matchesIntent && matchesType && matchesLocation;
    });
  }, [filters]);

  const handleSelectCategory = (category: CategoryItem) => {
    setFilters({
      location: '',
      intent: category.filterIntent ?? 'All',
      propertyType: category.filterType ?? 'All',
    });
    const section = document.getElementById('properties');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleChangeIntent = (intent: ListingIntent | 'All') => {
    setFilters((prev) => ({ ...prev, intent }));
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection activeFilters={filters} onSearch={setFilters} />
        <CategoriesSection onSelectCategory={handleSelectCategory} />
        <FeaturedProperties
          properties={filteredProperties}
          filters={filters}
          onChangeIntent={handleChangeIntent}
          onResetFilters={handleResetFilters}
          onSelectProperty={setSelectedProperty}
        />
        <AboutSection />
        <ServicesSection />
        <TestimonialsSection />
        <ContactSection />
        <LocationSection />
      </main>

      <Footer onSelectCategory={handleSelectCategory} />
      <FloatingWhatsApp />

      <PropertyDetailModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </div>
  );
}
