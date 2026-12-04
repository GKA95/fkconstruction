import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CUSTOMER_JOURNEY } from '../data/content';
import { AppLink } from '../context/RouterContext';
import { ConstructionTimeline } from '../components/ConstructionTimeline';
import { Reveal } from '../components/Reveal';

export function ApproachPage() {
  return (
    <div className="bg-[#F8F7F3]">
      <section className="bg-[#101D2C] text-white py-14 sm:py-20 border-b border-[#1E3148]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
            Our Approach
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight max-w-3xl">
            From Initial Consultation to Property Handover
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            A clear, phased customer journey designed to align scope, budget expectations, site
            safety, and communication before and during construction.
          </p>
        </div>
      </section>

      {/* 6-Step Proposed Customer Journey */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
              Proposed Customer Journey
            </p>
            <h2 className="font-display text-3xl font-bold text-[#101D2C]">
              Six Clear Steps for Every Building Project
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CUSTOMER_JOURNEY.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.04}>
                <div className="h-full bg-[#F8F7F3] border border-slate-200 p-6 sm:p-7 space-y-3">
                  <span className="block font-display text-sm font-bold text-[#D4A437] tabular-nums">
                    Step {step.number}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#101D2C]">{step.title}</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Construction Stages */}
      <section className="py-16 sm:py-20 bg-[#F8F7F3] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ConstructionTimeline />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-[#101D2C]">
              Ready for Step 01: Initial Consultation?
            </h2>
            <p className="text-sm text-[#64748B]">
              Submit your project outline or speak with F.K Construction Ltd directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <AppLink
              to="/quote"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c] transition-colors whitespace-nowrap"
            >
              <span>Request a Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
            <AppLink
              to="/diaspora"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#101D2C] text-white hover:bg-[#192B40] transition-colors whitespace-nowrap"
            >
              <span>Diaspora Enquiries</span>
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
