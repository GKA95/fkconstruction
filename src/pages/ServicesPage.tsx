import React from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
import { SITE_IMAGES } from '../config/images';
import { SERVICE_CATEGORIES } from '../data/content';
import { AppLink } from '../context/RouterContext';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';

export function ServicesPage() {
  return (
    <div className="bg-[#F8F7F3]">
      <section className="bg-[#101D2C] text-white py-14 sm:py-20 border-b border-[#1E3148]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
            Proposed Project Enquiry Categories
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight max-w-3xl">
            Construction Services & Enquiry Scopes
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Browse the proposed building categories below to frame your project enquiry. Exact
            capabilities and project scopes are confirmed directly with F.K Construction Ltd.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Clarification Banner */}
          <div className="bg-white border border-slate-200 p-5 flex items-start gap-3 text-sm text-[#64748B]">
            <Info className="w-5 h-5 text-[#D4A437] shrink-0 mt-0.5" />
            <p>
              These categories represent proposed enquiry scopes for demonstration purposes until the
              owner of F.K Construction Ltd confirms the exact service portfolio offered.
            </p>
          </div>

          <div className="space-y-8">
            {SERVICE_CATEGORIES.map((service, idx) => {
              const image = SITE_IMAGES[service.imageKey];
              const isReversed = idx % 2 === 1;
              return (
                <Reveal key={service.id}>
                  <article className="bg-white border border-slate-200 grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div
                      className={`lg:col-span-5 min-h-[260px] bg-[#101D2C] ${
                        isReversed ? 'lg:order-2' : ''
                      }`}
                    >
                      <SafeImage
                        src={image.src}
                        alt={image.alt}
                        fallbackTitle={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div
                      className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6 ${
                        isReversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <div className="space-y-4">
                        <span className="text-xs font-semibold text-[#64748B] tabular-nums">
                          {service.number} · Proposed Enquiry Category
                        </span>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101D2C]">
                          {service.title}
                        </h2>
                        <p className="text-base text-[#64748B] leading-relaxed">
                          {service.fullDesc}
                        </p>

                        <div className="pt-2">
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#101D2C] mb-3">
                            Typical Items Discussed Under This Enquiry
                          </h3>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {service.typicalScope.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-[#101D2C]"
                              >
                                <Check className="w-4 h-4 text-[#D4A437] shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4">
                        <AppLink
                          to={`/quote?type=${encodeURIComponent(service.title)}`}
                          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c] transition-colors whitespace-nowrap"
                        >
                          <span>Request Quotation for This Scope</span>
                          <ArrowRight className="w-4 h-4" />
                        </AppLink>
                        <AppLink
                          to="/contact"
                          className="text-sm font-semibold text-[#101D2C] hover:text-[#D4A437] transition-colors whitespace-nowrap"
                        >
                          Ask a General Question
                        </AppLink>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
