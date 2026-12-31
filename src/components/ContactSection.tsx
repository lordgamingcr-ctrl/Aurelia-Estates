import { FormEvent, useState } from 'react';
import { CheckCircle2, Phone, Send } from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { CONTACT, buildWhatsAppUrl } from '../constants/contact';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FormState {
  name: string;
  phone: string;
  interestedProperty: string;
  intent: 'Buy' | 'Rent';
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    interestedProperty: 'General Property Enquiry',
    intent: 'Buy',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (form.message.trim().length < 8) {
      nextErrors.message = 'Please add a brief message about your requirement.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const composedMessage = [
      `Hello Aurelia Estates,`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Looking to: ${form.intent}`,
      `Interested Property: ${form.interestedProperty}`,
      `Message: ${form.message.trim()}`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(composedMessage);
    setSubmittedUrl(waUrl);

    // Open WhatsApp cleanly in a new tab/app; also provide a direct anchor fallback below in case popup blockers intervene.
    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Contact Details & Prominent Buttons */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#8F6B14] mb-2">
                Direct Contact
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B192C] tracking-tight text-balance">
                Speak Directly With Aurelia Estates
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Reach out by phone call or WhatsApp to discuss buying, selling, renting, or scheduling a property viewing.
              </p>
            </div>

            <div className="rounded-xl bg-[#0B192C] text-white p-6 sm:p-8 space-y-6">
              <div className="space-y-4 pb-6 border-b border-white/15">
                <div>
                  <p className="text-xs text-[#EFE1B1] font-medium">Phone Number</p>
                  <p className="text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums mt-1">
                    {CONTACT.phoneRaw}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#EFE1B1] font-medium">WhatsApp Number</p>
                  <p className="text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums mt-1">
                    {CONTACT.phoneRaw}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={CONTACT.telHref}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-lg bg-[#D4AF37] text-[#0B192C] text-sm font-bold tracking-wide hover:bg-[#e1be4d] transition-colors duration-150 min-h-[52px]"
                >
                  <Phone className="w-5 h-5 shrink-0" />
                  <span>CALL NOW</span>
                </a>
                <a
                  href={CONTACT.defaultWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-lg bg-[#25D366] text-[#052310] text-sm font-bold tracking-wide hover:bg-[#2ee071] transition-colors duration-150 min-h-[52px]"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>WHATSAPP</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Simple No-Login Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5"
            >
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B192C]">
                  Send a Property Enquiry
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  No account required. Submitting validates your details and opens WhatsApp with your enquiry pre-filled—nothing is stored in a database.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enq-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Enter your name"
                    className={`w-full h-11 px-3.5 rounded-lg border text-sm text-slate-900 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#B88C21] ${
                      errors.name ? 'border-red-500 bg-red-50/40' : 'border-slate-200'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enq-phone"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="e.g. 9876543210"
                    className={`w-full h-11 px-3.5 rounded-lg border text-sm text-slate-900 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#B88C21] ${
                      errors.phone ? 'border-red-500 bg-red-50/40' : 'border-slate-200'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enq-property"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Interested Property
                  </label>
                  <select
                    id="enq-property"
                    value={form.interestedProperty}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        interestedProperty: e.target.value,
                      }))
                    }
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm text-slate-900 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#B88C21]"
                  >
                    <option value="General Property Enquiry">General Property Enquiry</option>
                    {PROPERTIES.map((prop) => (
                      <option key={prop.id} value={prop.title}>
                        {prop.title} ({prop.location})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enq-intent"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Buy or Rent
                  </label>
                  <select
                    id="enq-intent"
                    value={form.intent}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        intent: e.target.value as 'Buy' | 'Rent',
                      }))
                    }
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm text-slate-900 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#B88C21]"
                  >
                    <option value="Buy">Buy</option>
                    <option value="Rent">Rent</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="enq-message"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="enq-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share your preferred location, budget range, property type, or preferred time to call..."
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#B88C21] resize-y ${
                    errors.message ? 'border-red-500 bg-red-50/40' : 'border-slate-200'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#162d4b] transition-colors cursor-pointer min-h-[48px]"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>Submit Enquiry</span>
              </button>

              {submittedUrl && (
                <div
                  role="status"
                  className="rounded-lg bg-[#EBF9F0] border border-[#BEE5CB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#104d28]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#168743]" />
                    <p>
                      Your enquiry is ready for WhatsApp. It was not saved to a database. If WhatsApp did not open automatically, click the button to send it now.
                    </p>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#25D366] text-[#052310] text-xs font-bold whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Open WhatsApp</span>
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
