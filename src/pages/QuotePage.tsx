import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Phone } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { SERVICE_CATEGORIES } from '../data/content';
import { useRouter } from '../context/RouterContext';
import {
  formatQuotationWhatsAppMessage,
  QuotationPayload,
  validateOptionalEmail,
  validatePhoneNumber,
} from '../utils/whatsapp';
import { WhatsAppPreviewPanel } from '../components/WhatsAppPreviewPanel';

const CONSTRUCTION_STAGES = [
  'Land Acquired / Pre-Design Planning',
  'Architectural Drawings Ready (Pre-Construction)',
  'Site Preparation / Foundation Stage',
  'Substructure / Blockwork Stage',
  'Roofing Stage',
  'Finishing Stage (Plastering, Tiling, Painting)',
  'Existing Building Requiring Renovation',
];

const BUDGET_GHS_OPTIONS = [
  'Under GHS 150,000',
  'GHS 150,000 – GHS 350,000',
  'GHS 350,000 – GHS 750,000',
  'GHS 750,000 – GHS 1,500,000',
  'Above GHS 1,500,000',
  'Phased / To Be Discussed After Assessment',
];

export function QuotePage() {
  const { search } = useRouter();
  const projectTypeOptions = SERVICE_CATEGORIES.map((s) => s.title);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [consentChecked, setConsentChecked] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState<QuotationPayload>({
    customerName: '',
    telephone: '',
    email: '',
    projectLocation: '',
    projectType: projectTypeOptions[0],
    constructionStage: CONSTRUCTION_STAGES[1],
    estimatedBudgetGhs: BUDGET_GHS_OPTIONS[1],
    preferredStartDate: '',
    projectDescription: '',
  });

  // Pre-fill project type from query string (?type=...)
  useEffect(() => {
    const params = new URLSearchParams(search);
    const typeParam = params.get('type');
    if (typeParam && projectTypeOptions.includes(typeParam)) {
      setFormData((prev) => ({ ...prev, projectType: typeParam }));
    }
  }, [search]);

  const validateStep = (targetStep: 1 | 2 | 3 | 4): boolean => {
    const newErrors: Record<string, string> = {};

    if (targetStep === 1) {
      if (!formData.customerName.trim()) {
        newErrors.customerName = 'Customer name is required.';
      }
      const phoneCheck = validatePhoneNumber(formData.telephone);
      if (!phoneCheck.valid) {
        newErrors.telephone = phoneCheck.message || 'Valid telephone number is required.';
      }
      const emailCheck = validateOptionalEmail(formData.email || '');
      if (!emailCheck.valid) {
        newErrors.email = emailCheck.message || 'Enter a valid email address.';
      }
    }

    if (targetStep === 2) {
      if (!formData.projectLocation.trim()) {
        newErrors.projectLocation = 'Please enter the project location in Ghana.';
      }
    }

    if (targetStep === 3) {
      if (!formData.projectDescription.trim()) {
        newErrors.projectDescription = 'Please describe your project scope or goals.';
      }
    }

    if (targetStep === 4) {
      if (!consentChecked) {
        newErrors.consent =
          'Please confirm your consent to be contacted regarding this quotation enquiry.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step) && step < 4) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4);
    }
  };

  const handleBack = () => {
    setErrors({});
    if (step > 1) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4);
    }
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;
    setSubmittedMessage(formatQuotationWhatsAppMessage(formData));
  };

  const stepLabels = [
    { num: 1, title: 'Client Details' },
    { num: 2, title: 'Scope & Location' },
    { num: 3, title: 'Budget & Brief' },
    { num: 4, title: 'Review Summary' },
  ] as const;

  return (
    <div className="bg-[#F8F7F3]">
      <section className="bg-[#101D2C] text-white py-14 sm:py-20 border-b border-[#1E3148]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
            Request a Quotation
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight max-w-3xl">
            Prepare Your Construction Quotation Enquiry
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Provide your project location, construction stage, and estimated budget in Ghana cedis
            to generate a structured quotation summary for F.K Construction Ltd.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {submittedMessage ? (
            <WhatsAppPreviewPanel
              formattedMessage={submittedMessage}
              title="Quotation Request Ready"
              onReset={() => setSubmittedMessage(null)}
            />
          ) : (
            <div className="bg-white border border-slate-200 p-6 sm:p-8 lg:p-10 space-y-8">
              {/* Step Indicator */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pb-6 border-b border-slate-200">
                {stepLabels.map((item) => {
                  const isActive = step === item.num;
                  const isCompleted = step > item.num;
                  return (
                    <div
                      key={item.num}
                      className={`px-3.5 py-2.5 border text-xs ${
                        isActive
                          ? 'bg-[#101D2C] text-white border-[#101D2C]'
                          : isCompleted
                          ? 'bg-[#F8F7F3] text-[#101D2C] border-[#D4A437]'
                          : 'bg-white text-[#64748B] border-slate-200'
                      }`}
                    >
                      <span className="block font-semibold tabular-nums">
                        Step 0{item.num}
                      </span>
                      <span className="block font-medium mt-0.5 truncate">{item.title}</span>
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleFinalSubmit} noValidate className="space-y-6">
                {/* Step 1: Client Details */}
                {step === 1 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#101D2C]">
                        01. Your Contact Information
                      </h2>
                      <p className="text-sm text-[#64748B] mt-1">
                        Provide a valid Ghanaian or international telephone number so your enquiry
                        can be followed up accurately.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="quote-name"
                          className="block text-sm font-medium text-[#101D2C] mb-1.5"
                        >
                          Customer Name *
                        </label>
                        <input
                          id="quote-name"
                          type="text"
                          value={formData.customerName}
                          onChange={(e) =>
                            setFormData({ ...formData, customerName: e.target.value })
                          }
                          placeholder="Full name"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                        />
                        {errors.customerName && (
                          <p className="text-xs text-red-700 mt-1">{errors.customerName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-phone"
                          className="block text-sm font-medium text-[#101D2C] mb-1.5"
                        >
                          Telephone Number *
                        </label>
                        <input
                          id="quote-phone"
                          type="tel"
                          value={formData.telephone}
                          onChange={(e) =>
                            setFormData({ ...formData, telephone: e.target.value })
                          }
                          placeholder="+233 24 000 0000 or 024 000 0000"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                        />
                        {errors.telephone && (
                          <p className="text-xs text-red-700 mt-1">{errors.telephone}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-email"
                          className="block text-sm font-medium text-[#101D2C] mb-1.5"
                        >
                          Email Address (Optional)
                        </label>
                        <input
                          id="quote-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@example.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Project Scope & Location */}
                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#101D2C]">
                        02. Project Scope & Location
                      </h2>
                      <p className="text-sm text-[#64748B] mt-1">
                        Specify where the site is situated and which category best describes your
                        works.
                      </p>
                    </div>

                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="quote-location"
                          className="block text-sm font-medium text-[#101D2C] mb-1.5"
                        >
                          Project Location *
                        </label>
                        <input
                          id="quote-location"
                          type="text"
                          value={formData.projectLocation}
                          onChange={(e) =>
                            setFormData({ ...formData, projectLocation: e.target.value })
                          }
                          placeholder="e.g. Ashaiman, Tema, Spintex, Kasoa, East Legon"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                        />
                        {errors.projectLocation && (
                          <p className="text-xs text-red-700 mt-1">{errors.projectLocation}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-type"
                          className="block text-sm font-medium text-[#101D2C] mb-1.5"
                        >
                          Project Type
                        </label>
                        <select
                          id="quote-type"
                          value={formData.projectType}
                          onChange={(e) =>
                            setFormData({ ...formData, projectType: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                        >
                          {projectTypeOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="quote-stage"
                          className="block text-sm font-medium text-[#101D2C] mb-1.5"
                        >
                          Current Construction Stage
                        </label>
                        <select
                          id="quote-stage"
                          value={formData.constructionStage}
                          onChange={(e) =>
                            setFormData({ ...formData, constructionStage: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                        >
                          {CONSTRUCTION_STAGES.map((stage) => (
                            <option key={stage} value={stage}>
                              {stage}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Budget, Start Date & Description */}
                {step === 3 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#101D2C]">
                        03. Estimated Budget (GHS) & Project Brief
                      </h2>
                      <p className="text-sm text-[#64748B] mt-1">
                        Share an approximate Ghana cedis budget range, preferred timeline, and key
                        building details.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="quote-budget"
                          className="block text-sm font-medium text-[#101D2C] mb-1.5"
                        >
                          Estimated Budget in Ghana Cedis (GHS)
                        </label>
                        <select
                          id="quote-budget"
                          value={formData.estimatedBudgetGhs}
                          onChange={(e) =>
                            setFormData({ ...formData, estimatedBudgetGhs: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                        >
                          {BUDGET_GHS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="quote-start"
                          className="block text-sm font-medium text-[#101D2C] mb-1.5"
                        >
                          Preferred Start Date (Optional)
                        </label>
                        <input
                          id="quote-start"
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
                          htmlFor="quote-description"
                          className="block text-sm font-medium text-[#101D2C] mb-1.5"
                        >
                          Project Description *
                        </label>
                        <textarea
                          id="quote-description"
                          rows={5}
                          value={formData.projectDescription}
                          onChange={(e) =>
                            setFormData({ ...formData, projectDescription: e.target.value })
                          }
                          placeholder="Outline dimensions/plot size, number of rooms or floors, whether drawings exist, and key works needed..."
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F3] border border-slate-300 focus:border-[#101D2C] focus:outline-none"
                        />
                        {errors.projectDescription && (
                          <p className="text-xs text-red-700 mt-1">{errors.projectDescription}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Summary Review & Consent */}
                {step === 4 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#101D2C]">
                        04. Review Your Quotation Summary
                      </h2>
                      <p className="text-sm text-[#64748B] mt-1">
                        Verify all entries below before generating your WhatsApp quotation enquiry.
                      </p>
                    </div>

                    <dl className="bg-[#F8F7F3] border border-slate-200 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <dt className="text-xs text-[#64748B]">Customer Name</dt>
                        <dd className="font-semibold text-[#101D2C] mt-0.5">
                          {formData.customerName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#64748B]">Telephone</dt>
                        <dd className="font-semibold text-[#101D2C] mt-0.5 tabular-nums">
                          {formData.telephone}
                        </dd>
                      </div>
                      {formData.email?.trim() && (
                        <div>
                          <dt className="text-xs text-[#64748B]">Email</dt>
                          <dd className="font-semibold text-[#101D2C] mt-0.5">{formData.email}</dd>
                        </div>
                      )}
                      <div>
                        <dt className="text-xs text-[#64748B]">Project Location</dt>
                        <dd className="font-semibold text-[#101D2C] mt-0.5">
                          {formData.projectLocation}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#64748B]">Project Type</dt>
                        <dd className="font-semibold text-[#101D2C] mt-0.5">
                          {formData.projectType}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#64748B]">Construction Stage</dt>
                        <dd className="font-semibold text-[#101D2C] mt-0.5">
                          {formData.constructionStage}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#64748B]">Estimated Budget (GHS)</dt>
                        <dd className="font-semibold text-[#101D2C] mt-0.5">
                          {formData.estimatedBudgetGhs}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#64748B]">Preferred Start Date</dt>
                        <dd className="font-semibold text-[#101D2C] mt-0.5">
                          {formData.preferredStartDate || 'Flexible / To be discussed'}
                        </dd>
                      </div>
                      <div className="sm:col-span-2 pt-2 border-t border-slate-200">
                        <dt className="text-xs text-[#64748B]">Project Description</dt>
                        <dd className="text-[#101D2C] mt-1 whitespace-pre-line">
                          {formData.projectDescription}
                        </dd>
                      </div>
                    </dl>

                    <label className="flex items-start gap-3 cursor-pointer text-sm text-[#101D2C]">
                      <input
                        type="checkbox"
                        checked={consentChecked}
                        onChange={(e) => setConsentChecked(e.target.checked)}
                        className="mt-1 w-4 h-4 accent-[#101D2C]"
                      />
                      <span>
                        I consent to be contacted regarding this quotation enquiry via telephone or
                        WhatsApp. I understand that submitting this form previews a structured
                        message and does not store my personal information on this website.
                      </span>
                    </label>
                    {errors.consent && <p className="text-xs text-red-700">{errors.consent}</p>}
                  </div>
                )}

                {/* Navigation Controls */}
                <div className="pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-slate-300 text-[#101D2C] hover:bg-[#F8F7F3] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                  ) : (
                    <a
                      href={COMPANY_CONFIG.telephoneHref}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#64748B] hover:text-[#101D2C] tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#D4A437]" />
                      <span>Or call {COMPANY_CONFIG.telephoneDisplay}</span>
                    </a>
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#101D2C] text-white hover:bg-[#192B40] transition-colors cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-4 h-4 text-[#D4A437]" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c] transition-colors cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>Prepare Quotation Enquiry</span>
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
