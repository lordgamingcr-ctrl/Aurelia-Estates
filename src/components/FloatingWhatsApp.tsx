import { CONTACT } from '../constants/contact';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  return (
    <a
      href={CONTACT.defaultWhatsAppHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Aurelia Estates on WhatsApp (9045967475)"
      title="Chat on WhatsApp"
      className="whatsapp-ring fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/35 hover:scale-105 hover:bg-[#20bd5a] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B192C]"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
}
