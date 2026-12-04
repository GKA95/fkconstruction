import React from 'react';
import { ArrowRight, ArrowUpRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { SITE_IMAGES } from '../config/images';
import { COMPANY_VALUES } from '../data/content';
import { AppLink } from '../context/RouterContext';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';

export function AboutPage() {
  return (
    <div className="bg-[#F8F7F3]">
      {/* Page Banner */}
      <section className="bg-[#101D2C] text-white py-14 sm:py-20 border-b border-[#1E3148]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
            About Us
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight max-w-3xl">
            Building Today. Shaping Tomorrow.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {COMPANY_CONFIG.name} is a building and construction contractor situated in{' '}
            {COMPANY_CONFIG.location}.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <Reveal className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101D2C]">
              Grounded in Ashaiman, Serving Property Owners Across Greater Accra
            </h2>
            <p className="text-base text-[#64748B] leading-relaxed">
              Operating within the building and construction contracting sector,{' '}
              {COMPANY_CONFIG.name} provides a direct point of contact for residential and
              commercial construction enquiries in Ashaiman and Greater Accra.
            </p>
            <p className="text-base text-[#64748B] leading-relaxed">
              This website is a personalized corporate demonstration prepared by{' '}
              {COMPANY_CONFIG.developer.name} to present a structured digital identity, clear
              enquiry workflows, and Ghanaian construction resources—without fabricating unverified
              company history, staff profiles, completed project claims, or awards.
            </p>

            {/* Verified Public Profile Details */}
            <div className="bg-[#F8F7F3] border border-slate-200 p-6 space-y-4">
              <h3 className="font-display text-base font-bold text-[#101D2C]">
                Publicly Listed Business Details
              </h3>
              <dl className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D4A437] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs text-[#64748B]">Location</dt>
                    <dd className="font-medium text-[#101D2C]">{COMPANY_CONFIG.location}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#D4A437] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs text-[#64748B]">Postal Address</dt>
                    <dd className="font-medium text-[#101D2C]">{COMPANY_CONFIG.postalAddress}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#D4A437] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs text-[#64748B]">Telephone</dt>
                    <dd>
                      <a
                        href={COMPANY_CONFIG.telephoneHref}
                        className="font-medium text-[#101D2C] hover:text-[#D4A437] tabular-nums"
                      >
                        {COMPANY_CONFIG.telephoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="pt-2 border-t border-slate-200">
                <a
                  href={COMPANY_CONFIG.businessReferenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101D2C] hover:text-[#D4A437] transition-colors"
                >
                  <span>View Business Reference on GhanaYello</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="h-full min-h-[340px] bg-[#F8F7F3] border border-slate-200 flex flex-col">
              <div className="flex-1 overflow-hidden bg-[#101D2C]">
                <SafeImage
                  src={SITE_IMAGES.heroVilla.src}
                  alt={SITE_IMAGES.heroVilla.alt}
                  fallbackTitle={COMPANY_CONFIG.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-5 py-3.5 text-xs text-[#64748B] border-t border-slate-200 bg-white">
                {SITE_IMAGES.heroVilla.caption}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Proposed Company Values */}
      <section className="py-16 sm:py-20 bg-[#F8F7F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
              Proposed Principles
            </p>
            <h2 className="font-display text-3xl font-bold text-[#101D2C]">
              Values Guiding Client Enquiries & Project Delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPANY_VALUES.map((val) => (
              <div key={val.title} className="bg-white border border-slate-200 p-6 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <Check className="w-5 h-5 text-[#D4A437] shrink-0" />
                  <h3 className="font-display text-lg font-bold text-[#101D2C]">{val.title}</h3>
                </div>
                <p className="text-sm text-[#64748B] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap gap-4">
            <AppLink
              to="/quote"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c] transition-colors"
            >
              <span>Request a Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
            <AppLink
              to="/approach"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#101D2C] text-white hover:bg-[#192B40] transition-colors"
            >
              <span>See Our Approach</span>
              <ArrowRight className="w-4 h-4 text-[#D4A437]" />
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
