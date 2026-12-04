import React, { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import {
  buildWhatsAppUrl,
  ContactPayload,
  formatContactWhatsAppMessage,
  validatePhoneNumber,
} from '../utils/whatsapp';
import { WhatsAppPreviewPanel } from '../components/WhatsAppPreviewPanel';

const TOPICS = [
  'General Construction Enquiry',
  'Site Visit / Consultation Request',
  'Renovation Discussion',
  'Diaspora Building Question',
  'Other',
];

export function ContactPage() {
  const [formData, setFormData] = useState<ContactPayload>({
    name: '',
    telephone: '',
    subject: TOPICS[0],
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${COMPANY_CONFIG.name}, I would like to make an enquiry.`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Please enter your name.';
    const phoneCheck = validatePhoneNumber(formData.telephone);
    if (!phoneCheck.valid) newErrors.telephone = phoneCheck.message || 'Valid phone required.';
    if (!formData.message.trim()) newErrors.message = 'Please enter your enquiry message.';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setPreparedMessage(formatContactWhatsAppMessage(formData));
  };

  return (
    <div className="bg-[#F8F7F3]">
      <section className="bg-[#101D2C] text-white py-14 sm:py-20 border-b border-[#1E3148]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
            Contact Us
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight max-w-3xl">
            Get in Touch with {COMPANY_CONFIG.name}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Reach out by telephone, provisional WhatsApp enquiry, postal mail, or the contact form
            below.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Publicly Listed Contact Information & Ashaiman Area Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-xl font-bold text-[#101D2C]">
                Publicly Listed Contact Details
              </h2>

              <dl className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#D4A437] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs text-[#64748B]">Telephone</dt>
                    <dd className="mt-0.5">
                      <a
                        href={COMPANY_CONFIG.telephoneHref}
                        className="font-display text-base font-bold text-[#101D2C] hover:text-[#D4A437] transition-colors tabular-nums"
                      >
                        {COMPANY_CONFIG.telephoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MessageCircle className="w-5 h-5 text-[#D4A437] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs text-[#64748B]">WhatsApp (Provisional)</dt>
                    <dd className="mt-0.5">
                      <a
                        href={quickWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#101D2C] hover:text-[#D4A437] transition-colors tabular-nums inline-flex items-center gap-1.5"
                      >
                        <span>{COMPANY_CONFIG.whatsappDisplay}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#D4A437] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs text-[#64748B]">Location</dt>
                    <dd className="font-medium text-[#101D2C] mt-0.5">
                      {COMPANY_CONFIG.location}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#D4A437] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs text-[#64748B]">Postal Address</dt>
                    <dd className="font-medium text-[#101D2C] mt-0.5">
                      {COMPANY_CONFIG.postalAddress}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-3">
                <a
                  href={COMPANY_CONFIG.telephoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#101D2C] text-white hover:bg-[#192B40] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D4A437]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Ashaiman Area Map Search */}
            <div className="bg-white border border-slate-200 overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-sm font-bold text-[#101D2C]">
                    Ashaiman, Greater Accra Area Map
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    General area search (exact office street address not published).
                  </p>
                </div>
                <a
                  href={COMPANY_CONFIG.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#101D2C] hover:text-[#D4A437] whitespace-nowrap inline-flex items-center gap-1"
                >
                  <span>Open Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="aspect-[16/10] bg-slate-100">
                <iframe
                  title="Google Maps area search for Ashaiman, Greater Accra, Ghana"
                  src={COMPANY_CONFIG.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            {preparedMessage ? (
              <WhatsAppPreviewPanel
                formattedMessage={preparedMessage}
                title="Prepared Contact Enquiry Message"
                onReset={() => setPreparedMessage(null)}
              />
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-slate-200 p-6 sm:p-8 lg:p-10 space-y-6"
              >
                <div className="space-y-1 border-b border-slate-200 pb-4">
                  <h2 className="font-display text-2xl font-bold text-[#101D2C]">
                    Send a Contact Enquiry
                  </h2>
                  <p className="text-sm text-[#64748B]">
                    Have a general question before requesting a full quotation? Send us your note
                    below.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#101D2C] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Samuel Mensah"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                    />
                    {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#101D2C] mb-1.5"
                    >
                      Telephone / WhatsApp Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.telephone}
                      onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                      placeholder="+233 24 000 0000"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                    />
                    {errors.telephone && (
                      <p className="text-xs text-red-700 mt-1">{errors.telephone}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-medium text-[#101D2C] mb-1.5"
                    >
                      Enquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#101D2C] mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="How can F.K Construction Ltd assist with your enquiry?"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-700 mt-1">{errors.message}</p>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#64748B]">
                    Generates a structured WhatsApp enquiry preview without storing your details.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3.5 text-sm font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Preview & Prepare Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
