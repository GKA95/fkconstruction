import React from 'react';
import { COMPANY_CONFIG } from '../config/company';
import { AppLink } from '../context/RouterContext';

export function PrivacyPage() {
  return (
    <div className="bg-[#F8F7F3]">
      <section className="bg-[#101D2C] text-white py-14 sm:py-16 border-b border-[#1E3148]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
            Legal & Data Handling
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-300">
            Privacy-conscious handling for the {COMPANY_CONFIG.name} corporate website
            demonstration.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-slate-200 p-6 sm:p-10 space-y-8 text-sm sm:text-base text-[#64748B] leading-relaxed">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#101D2C]">
              1. No Persistent Customer Storage
            </h2>
            <p>
              This website does not maintain customer accounts, backend user databases, or tracking
              profiles. Information you type into the Quotation, Diaspora, or Contact forms remains
              solely in your browser memory during your session so it can be formatted into a
              structured WhatsApp enquiry message.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#101D2C]">
              2. Explicit User-Initiated Communication
            </h2>
            <p>
              In Demonstration Mode, submitting a form generates an on-screen message preview without
              transmitting your data. When you choose to proceed via WhatsApp or telephone (
              {COMPANY_CONFIG.telephoneDisplay}), communication occurs directly on your chosen
              device application under your control.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#101D2C]">
              3. Embedded Area Map & External Links
            </h2>
            <p>
              Our Contact page includes a general Google Maps area search for Ashaiman, Greater
              Accra, and external reference links (such as GhanaYello and{' '}
              {COMPANY_CONFIG.developer.name}). Accessing third-party links is subject to those
              providers&apos; own privacy terms.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#101D2C]">4. Enquiries</h2>
            <p>
              For questions regarding this demonstration or company contact details, please reach
              out via telephone at{' '}
              <a
                href={COMPANY_CONFIG.telephoneHref}
                className="text-[#101D2C] font-semibold hover:text-[#D4A437] tabular-nums"
              >
                {COMPANY_CONFIG.telephoneDisplay}
              </a>{' '}
              or postal address {COMPANY_CONFIG.postalAddress}.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <AppLink
              to="/"
              className="text-sm font-semibold text-[#101D2C] hover:text-[#D4A437] transition-colors"
            >
              Return to Homepage
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
