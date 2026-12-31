import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/properties';
import { CategoryItem } from '../types/property';
import { SmartImage } from './SmartImage';

interface CategoriesSectionProps {
  onSelectCategory: (category: CategoryItem) => void;
}

export function CategoriesSection({ onSelectCategory }: CategoriesSectionProps) {
  return (
    <section
      id="categories"
      className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#8F6B14] mb-2">
              Browse by Category
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B192C] tracking-tight text-balance">
              Explore Property Categories
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Select a category to filter the illustrative listings below and compare available residential, commercial, and land options.
          </p>
        </div>

        {/* Asymmetric editorial grid: 2 wide top cards + 3 balanced bottom cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6">
          {CATEGORIES.map((category, idx) => {
            const spanClass =
              idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            const heightClass =
              idx < 2 ? 'h-64 sm:h-72' : 'h-60 sm:h-64';

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`group relative ${spanClass} ${heightClass} rounded-xl overflow-hidden text-left bg-[#0B192C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88C21] focus-visible:ring-offset-2 cursor-pointer`}
              >
                <SmartImage
                  src={category.image}
                  alt={category.title}
                  fallbackTitle={category.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#06101E]/90 via-[#0B192C]/35 to-transparent transition-opacity duration-200 group-hover:from-[#06101E]/95"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white leading-tight">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-200/95 leading-snug max-w-sm">
                      {category.subtitle}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white inline-flex items-center justify-center shrink-0 transition-colors duration-150 group-hover:bg-[#D4AF37] group-hover:text-[#0B192C] group-hover:border-[#D4AF37]"
                  >
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
