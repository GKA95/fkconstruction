import React from 'react';
import { ArrowRight, MessageCircle, Phone, Check } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { SITE_IMAGES } from '../config/images';
import {
  COMPANY_VALUES,
  CUSTOMER_JOURNEY,
  SERVICE_CATEGORIES,
} from '../data/content';
import { AppLink } from '../context/RouterContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { HeroSlider } from '../components/HeroSlider';
import { SafeImage } from '../components/SafeImage';
import { ConstructionTimeline } from '../components/ConstructionTimeline';
import { GallerySection } from '../components/GallerySection';
import { Reveal } from '../components/Reveal';

export function HomePage() {
  const quickWhatsApp = buildWhatsAppUrl(
    `Hello ${COMPANY_CONFIG.name}, I would like to discuss a construction project.`
  );

  return (
    <div>
      {/* 1. Hero Slider */}
      <HeroSlider />

      {/* 2. Company Introduction */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8F7F3] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
                  Building Contractor · {COMPANY_CONFIG.location}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101D2C] tracking-tight">
                  Reliable Building Contracting Grounded in Greater Accra
                </h2>
              </div>

              <p className="text-base text-[#64748B] leading-relaxed">
                {COMPANY_CONFIG.name} is a building and construction contracting company based in{' '}
                {COMPANY_CONFIG.location}. Whether planning a new family residence, a commercial
                development, structural foundation works, or property renovations, clear planning
                and sound workmanship set the standard from day one.
              </p>

              <p className="text-base text-[#64748B] leading-relaxed">
                This personalized demonstration illustrates how prospective local and diaspora
                clients can explore enquiry categories, understand Ghanaian construction stages, and
                submit structured project details for quotation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                <div>
                  <span className="block text-xs font-medium text-[#64748B]">Primary Location</span>
                  <span className="block text-sm font-semibold text-[#101D2C] mt-1">
                    {COMPANY_CONFIG.location}
                  </span>
                </div>
                <div>
                  <span className="block text-xs font-medium text-[#64748B]">Direct Telephone</span>
                  <a
                    href={COMPANY_CONFIG.telephoneHref}
                    className="block text-sm font-semibold text-[#101D2C] hover:text-[#D4A437] transition-colors mt-1 tabular-nums"
                  >
                    {COMPANY_CONFIG.telephoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <AppLink
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#101D2C] text-white hover:bg-[#192B40] transition-colors whitespace-nowrap"
                >
                  <span>About F.K Construction</span>
                  <ArrowRight className="w-4 h-4 text-[#D4A437]" />
                </AppLink>
                <AppLink
                  to="/diaspora"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#101D2C] hover:text-[#D4A437] transition-colors whitespace-nowrap"
                >
                  <span>Building from Abroad?</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="h-full min-h-[340px] bg-white border border-slate-200 flex flex-col">
                <div className="flex-1 overflow-hidden bg-[#101D2C]">
                  <SafeImage
                    src={SITE_IMAGES.heroConcreteSite.src}
                    alt={SITE_IMAGES.heroConcreteSite.alt}
                    fallbackTitle={COMPANY_CONFIG.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-5 py-3.5 bg-white border-t border-slate-200 text-xs text-[#64748B]">
                  {SITE_IMAGES.heroConcreteSite.caption}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Construction Services (Proposed Enquiry Categories) */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
                Proposed Project Enquiry Categories
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101D2C] tracking-tight">
                Construction Scopes You Can Enquire About
              </h2>
              <p className="text-base text-[#64748B] leading-relaxed">
                Presented as enquiry categories to help structure your project brief. Exact service
                availability and scope are confirmed directly during consultation with F.K
                Construction Ltd.
              </p>
            </div>

            <AppLink
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#101D2C] hover:text-[#D4A437] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Enquiry Categories</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CATEGORIES.map((service, idx) => {
              const img = SITE_IMAGES[service.imageKey];
              return (
                <Reveal key={service.id} delay={idx * 0.04}>
                  <article className="h-full bg-[#F8F7F3] border border-slate-200 flex flex-col justify-between group">
                    <div>
                      <div className="aspect-[16/10] overflow-hidden bg-[#101D2C]">
                        <SafeImage
                          src={img.src}
                          alt={img.alt}
                          fallbackTitle={service.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-6 space-y-3">
                        <div className="text-xs font-semibold text-[#64748B] tabular-nums">
                          {service.number} · Enquiry Category
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#101D2C]">
                          {service.title}
                        </h3>
                        <p className="text-sm text-[#64748B] leading-relaxed">
                          {service.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-slate-200/80 flex items-center justify-between">
                      <AppLink
                        to={`/quote?type=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#101D2C] hover:text-[#D4A437] transition-colors"
                      >
                        <span>Enquire for Quote</span>
                        <ArrowRight className="w-4 h-4" />
                      </AppLink>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive Construction Progress Timeline */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8F7F3] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <ConstructionTimeline />
          </Reveal>
        </div>
      </section>

      {/* 5. Project Gallery Preview */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
                Architectural Showcase
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101D2C] tracking-tight">
                Ghanaian Residential, Commercial & Site Gallery
              </h2>
              <p className="text-base text-[#64748B] leading-relaxed">
                Explore Ghanaian building types and construction disciplines. This gallery structure
                is ready to showcase genuine F.K Construction Ltd project photography as supplied.
              </p>
            </div>

            <AppLink
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#101D2C] hover:text-[#D4A437] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Full Gallery Page</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>

          <GallerySection />
        </div>
      </section>

      {/* 6. Our Approach (Proposed Customer Journey) */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#101D2C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
                Proposed Customer Journey
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                A Structured Approach from First Call to Handover
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Designed to keep residential and commercial building clients informed at every
                decision point—from initial assessment through final completion.
              </p>
            </div>

            <AppLink
              to="/approach"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D4A437] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Read Full Approach</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CUSTOMER_JOURNEY.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.04}>
                <div className="h-full bg-[#162638] border border-[#243952] p-6 sm:p-7 space-y-3">
                  <span className="block font-display text-sm font-semibold text-[#D4A437] tabular-nums">
                    {step.number}.
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">{step.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Choose Us (Proposed Company Values) */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8F7F3] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
              Proposed Core Values
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101D2C] tracking-tight">
              Standards Built Around Trust and Workmanship
            </h2>
            <p className="text-base text-[#64748B] leading-relaxed">
              Every project enquiry is guided by straightforward principles rather than exaggerated
              promises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPANY_VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 0.03}>
                <div className="h-full bg-white border border-slate-200 p-6 sm:p-7 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <Check className="w-5 h-5 text-[#D4A437] shrink-0" />
                    <h3 className="font-display text-lg font-bold text-[#101D2C]">{val.title}</h3>
                  </div>
                  <p className="text-sm text-[#64748B] leading-relaxed">{val.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final Call to Action */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#101D2C] text-white p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
                {COMPANY_CONFIG.name} · {COMPANY_CONFIG.location}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Ready to Start Your Construction Project?
              </h2>
              <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                Share your plot location, building goals, and construction stage to request a
                quotation, or speak directly by phone or WhatsApp.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <AppLink
                to="/quote"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c] transition-colors whitespace-nowrap"
              >
                <span>Request a Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </AppLink>

              <a
                href={quickWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold border border-white/30 text-white hover:bg-white hover:text-[#101D2C] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#D4A437]" />
                <span>WhatsApp</span>
              </a>

              <a
                href={COMPANY_CONFIG.telephoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold border border-[#D4A437]/70 text-white hover:bg-[#D4A437] hover:text-[#101D2C] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
