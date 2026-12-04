import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';
import { AppLink } from '../context/RouterContext';

const FAQ_CATEGORIES = [
  'All',
  'Enquiries & Quotations',
  'Project Scope & Timelines',
  'Renovation',
  'Diaspora & Contact',
] as const;

export function FaqPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof FAQ_CATEGORIES)[number]>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const items =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-[#F8F7F3]">
      <section className="bg-[#101D2C] text-white py-14 sm:py-20 border-b border-[#1E3148]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
            Frequently Asked Questions
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight max-w-3xl">
            Answers About Enquiries, Quotations & Building in Ghana
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Straightforward answers covering project enquiries, quotation preparation, timelines,
            renovations, and diaspora communication.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Category Filter */}
          <div
            role="group"
            aria-label="Filter FAQs by topic"
            className="flex flex-wrap items-center gap-1.5 bg-white border border-slate-200 p-1.5"
          >
            {FAQ_CATEGORIES.map((category) => {
              const active = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#101D2C] text-white'
                      : 'text-[#64748B] hover:text-[#101D2C] hover:bg-[#F8F7F3]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Accordion List */}
          <div className="bg-white border border-slate-200 divide-y divide-slate-200">
            {items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full px-6 py-5 text-left flex items-start justify-between gap-4 hover:bg-[#F8F7F3]/60 transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="block text-xs font-medium text-[#64748B]">
                        {item.category}
                      </span>
                      <span className="block font-display text-base sm:text-lg font-semibold text-[#101D2C]">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#101D2C] shrink-0 mt-1 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#D4A437]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#64748B] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Still Have Questions */}
          <div className="bg-[#101D2C] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Need Specific Guidance on Your Plot or Project?
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                Start a structured quotation enquiry or get in touch directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <AppLink
                to="/quote"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c] transition-colors whitespace-nowrap"
              >
                <span>Request a Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </AppLink>
              <AppLink
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border border-white/30 text-white hover:bg-white hover:text-[#101D2C] transition-colors whitespace-nowrap"
              >
                <span>Contact Us</span>
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
