import { Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CATEGORIES } from '../data/properties';
import { CategoryItem } from '../types/property';
import { CONTACT } from '../constants/contact';

interface FooterProps {
  onSelectCategory: (category: CategoryItem) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Properties', href: '#properties' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact Us', href: '#contact' },
];

export function Footer({ onSelectCategory }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#06101E] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Demo Note */}
          <div className="space-y-4">
            <a href="#home" aria-label="Aurelia Estates Home" className="inline-block">
              <BrandMark tone="light" />
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Residential homes, luxury villas, commercial properties, rentals, and plots presented with direct phone and WhatsApp assistance.
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Public client demonstration site. Listings and sample feedback are illustrative placeholders.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-[#D4AF37] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Categories */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-4">
              Property Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className="text-slate-400 hover:text-[#D4AF37] transition-colors text-left cursor-pointer"
                  >
                    {category.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Placeholders */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-4">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={CONTACT.telHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-[#D4AF37] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.defaultWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-[#25D366] transition-colors tabular-nums"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>WhatsApp: {CONTACT.phoneRaw}</span>
                </a>
              </li>
            </ul>

            <div className="mt-6 pt-5 border-t border-white/10">
              <p className="text-xs text-slate-500 mb-2.5">Social Profiles (Placeholders)</p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-400">
                <a href="#contact" className="hover:text-[#D4AF37] transition-colors">
                  Instagram
                </a>
                <a href="#contact" className="hover:text-[#D4AF37] transition-colors">
                  Facebook
                </a>
                <a href="#contact" className="hover:text-[#D4AF37] transition-colors">
                  YouTube
                </a>
                <a href="#contact" className="hover:text-[#D4AF37] transition-colors">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>&copy; {year} Aurelia Estates. All rights reserved.</p>
          <p>Direct Enquiries: {CONTACT.phoneRaw}</p>
        </div>
      </div>
    </footer>
  );
}
