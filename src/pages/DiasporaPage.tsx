import React, { useState } from 'react';
import { Globe, Info, Check, Phone } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { SITE_IMAGES } from '../config/images';
import {
  DiasporaPayload,
  formatDiasporaWhatsAppMessage,
  validatePhoneNumber,
} from '../utils/whatsapp';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppPreviewPanel } from '../components/WhatsAppPreviewPanel';

const PROPERTY_TYPES = [
  'Single-Storey Family Home',
  'Two-Storey / Multi-Storey Residence',
  'Apartment / Rental Units',
  'Commercial / Mixed-Use Building',
  'Renovation / Uncompleted Structure Completion',
  'Boundary Wall & Site Preparation',
];

const BUDGET_RANGES = [
  'Under GHS 250,000',
  'GHS 250,000 – GHS 500,000',
  'GHS 500,000 – GHS 1,000,000',
  'Above GHS 1,000,000',
  'Phased Budget / To Be Discussed',
];

export function DiasporaPage() {
  const [formData, setFormData] = useState<DiasporaPayload>({
    fullName: '',
    countryOfResidence: '',
    phoneOrWhatsapp: '',
    projectLocationGhana: '',
    propertyType: PROPERTY_TYPES[0],
    estimatedBudget: BUDGET_RANGES[1],
    preferredStartDate: '',
    projectDescription: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Please enter your full name.';
    if (!formData.countryOfResidence.trim())
      newErrors.countryOfResidence = 'Please specify your current country of residence.';

    const phoneValidation = validatePhoneNumber(formData.phoneOrWhatsapp);
    if (!phoneValidation.valid) {
      newErrors.phoneOrWhatsapp =
        phoneValidation.message || 'Please enter a valid international or Ghanaian number.';
    }

    if (!formData.projectLocationGhana.trim())
      newErrors.projectLocationGhana = 'Please enter the plot or property location in Ghana.';
    if (!formData.projectDescription.trim())
      newErrors.projectDescription = 'Please briefly describe what you intend to build or renovate.';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setPreparedMessage(formatDiasporaWhatsAppMessage(formData));
  };

  return (
    <div className="bg-[#F8F7F3]">
      {/* Hero Banner */}
      <section className="bg-[#101D2C] text-white py-14 sm:py-20 border-b border-[#1E3148]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
              <Globe className="w-4 h-4" />
              <span>Proposed Diaspora Enquiry Channel</span>
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Planning to Build in Ghana While Living Abroad?
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Building or renovating property in Ashaiman or Greater Accra from overseas starts with
              structured communication, realistic budgeting, and clear construction milestones.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[16/10] bg-[#162638] border border-[#243952] overflow-hidden">
              <SafeImage
                src={SITE_IMAGES.heroVilla.src}
                alt={SITE_IMAGES.heroVilla.alt}
                fallbackTitle="Building in Ghana"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Guidance + Enquiry Form */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Why Planning & Milestone Clarity Matter */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-bold text-[#101D2C]">
                Key Pillars for Successful Diaspora Projects
              </h2>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Distance makes informal verbal updates risky. Before committing funds, align on
                these practical foundations:
              </p>

              <ul className="space-y-4 text-sm text-[#101D2C]">
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#D4A437] shrink-0 mt-1" />
                  <div>
                    <strong className="block">Upfront Project Planning</strong>
                    <span className="text-[#64748B]">
                      Confirm site boundaries, architectural drawings, and scope before work begins.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#D4A437] shrink-0 mt-1" />
                  <div>
                    <strong className="block">Transparent Budgeting</strong>
                    <span className="text-[#64748B]">
                      Separate structural shell costs from finishing selections to avoid mid-build
                      surprises.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#D4A437] shrink-0 mt-1" />
                  <div>
                    <strong className="block">Construction Milestones</strong>
                    <span className="text-[#64748B]">
                      Structure work into distinct physical stages—foundation, blockwork, roofing,
                      and finishes.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#D4A437] shrink-0 mt-1" />
                  <div>
                    <strong className="block">Clear Communication & Updates</strong>
                    <span className="text-[#64748B]">
                      Establish agreed channels for questions, site photographs, and milestone
                      reviews.
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-[#101D2C] text-white p-6 space-y-3">
              <div className="flex items-start gap-2.5 text-xs text-slate-300">
                <Info className="w-4 h-4 text-[#D4A437] shrink-0 mt-0.5" />
                <span>
                  This form is presented as a structured <strong>enquiry channel</strong> for
                  Nigerian/Ghanaian diaspora clients—not a pre-confirmed diaspora project management
                  contract. Speak directly on{' '}
                  <a
                    href={COMPANY_CONFIG.telephoneHref}
                    className="text-[#D4A437] underline tabular-nums"
                  >
                    {COMPANY_CONFIG.telephoneDisplay}
                  </a>{' '}
                  to discuss how your build can be supported.
                </span>
              </div>
              <a
                href={COMPANY_CONFIG.telephoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#D4A437] transition-colors pt-1 tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D4A437]" />
                <span>Call {COMPANY_CONFIG.telephoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Diaspora Enquiry Form or WhatsApp Preview */}
          <div className="lg:col-span-7">
            {preparedMessage ? (
              <WhatsAppPreviewPanel
                formattedMessage={preparedMessage}
                title="Prepared Diaspora WhatsApp Enquiry"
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
                    Diaspora Project Enquiry Form
                  </h2>
                  <p className="text-sm text-[#64748B]">
                    Complete your details below to generate a structured WhatsApp enquiry.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="diaspora-name"
                      className="block text-sm font-medium text-[#101D2C] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="diaspora-name"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Kwame Boateng"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="diaspora-country"
                      className="block text-sm font-medium text-[#101D2C] mb-1.5"
                    >
                      Country of Residence *
                    </label>
                    <input
                      id="diaspora-country"
                      type="text"
                      value={formData.countryOfResidence}
                      onChange={(e) =>
                        setFormData({ ...formData, countryOfResidence: e.target.value })
                      }
                      placeholder="e.g. United Kingdom, USA, Germany"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                    />
                    {errors.countryOfResidence && (
                      <p className="text-xs text-red-700 mt-1">{errors.countryOfResidence}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="diaspora-phone"
                      className="block text-sm font-medium text-[#101D2C] mb-1.5"
                    >
                      Telephone or WhatsApp Number *
                    </label>
                    <input
                      id="diaspora-phone"
                      type="tel"
                      value={formData.phoneOrWhatsapp}
                      onChange={(e) =>
                        setFormData({ ...formData, phoneOrWhatsapp: e.target.value })
                      }
                      placeholder="e.g. +44 7700 900123"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                    />
                    {errors.phoneOrWhatsapp && (
                      <p className="text-xs text-red-700 mt-1">{errors.phoneOrWhatsapp}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="diaspora-location"
                      className="block text-sm font-medium text-[#101D2C] mb-1.5"
                    >
                      Project Location in Ghana *
                    </label>
                    <input
                      id="diaspora-location"
                      type="text"
                      value={formData.projectLocationGhana}
                      onChange={(e) =>
                        setFormData({ ...formData, projectLocationGhana: e.target.value })
                      }
                      placeholder="e.g. Ashaiman, Tema Community 25, East Legon"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                    />
                    {errors.projectLocationGhana && (
                      <p className="text-xs text-red-700 mt-1">{errors.projectLocationGhana}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="diaspora-type"
                      className="block text-sm font-medium text-[#101D2C] mb-1.5"
                    >
                      Property Type
                    </label>
                    <select
                      id="diaspora-type"
                      value={formData.propertyType}
                      onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                    >
                      {PROPERTY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="diaspora-budget"
                      className="block text-sm font-medium text-[#101D2C] mb-1.5"
                    >
                      Estimated Budget (GHS)
                    </label>
                    <select
                      id="diaspora-budget"
                      value={formData.estimatedBudget}
                      onChange={(e) =>
                        setFormData({ ...formData, estimatedBudget: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="diaspora-start"
                      className="block text-sm font-medium text-[#101D2C] mb-1.5"
                    >
                      Preferred Start Date (Optional)
                    </label>
                    <input
                      id="diaspora-start"
                      type="date"
                      value={formData.preferredStartDate}
                      onChange={(e) =>
                        setFormData({ ...formData, preferredStartDate: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="diaspora-description"
                      className="block text-sm font-medium text-[#101D2C] mb-1.5"
                    >
                      Project Description *
                    </label>
                    <textarea
                      id="diaspora-description"
                      rows={4}
                      value={formData.projectDescription}
                      onChange={(e) =>
                        setFormData({ ...formData, projectDescription: e.target.value })
                      }
                      placeholder="Describe your plot status, whether you have architectural drawings, number of bedrooms/storeys, or renovation scope..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                    />
                    {errors.projectDescription && (
                      <p className="text-xs text-red-700 mt-1">{errors.projectDescription}</p>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#64748B]">
                    Your information is formatted in-browser only and not stored on any server.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3.5 text-sm font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Generate WhatsApp Enquiry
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
