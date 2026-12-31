import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACT } from '../constants/contact';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Properties', href: '#properties' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact Us', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#0B192C]/98 backdrop-blur-md border-b border-white/10 shadow-sm'
          : 'bg-gradient-to-b from-[#0B192C]/85 via-[#0B192C]/45 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-md shrink-0"
          aria-label="Aurelia Estates Home"
        >
          <BrandMark tone="light" />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/90"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#D4AF37] hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Direct Contact Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href={CONTACT.defaultWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="WhatsApp Aurelia Estates"
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#25D366]/15 border border-[#25D366]/45 text-[#4BE384] hover:bg-[#25D366] hover:text-[#062411] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] shrink-0"
          >
            <WhatsAppIcon className="w-5 h-5" />
          </a>

          <a
            href={CONTACT.telHref}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg bg-[#D4AF37] text-[#0B192C] text-xs sm:text-sm font-semibold hover:bg-[#e1be4d] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white min-h-[40px]"
          >
            <Phone className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] shrink-0"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0B192C] border-t border-white/10 px-4 pt-3 pb-5 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 text-base font-medium text-white/90 hover:text-[#D4AF37] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a
              href={CONTACT.telHref}
              onClick={handleLinkClick}
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#D4AF37] text-[#0B192C] text-sm font-semibold min-h-[44px]"
            >
              <Phone className="w-4 h-4" />
              <span>{CONTACT.phoneRaw}</span>
            </a>
            <a
              href={CONTACT.defaultWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#25D366] text-[#062411] text-sm font-semibold min-h-[44px]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
