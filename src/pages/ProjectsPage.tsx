import React from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { AppLink } from '../context/RouterContext';
import { GallerySection } from '../components/GallerySection';

export function ProjectsPage() {
  return (
    <div className="bg-[#F8F7F3]">
      <section className="bg-[#101D2C] text-white py-14 sm:py-20 border-b border-[#1E3148]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
            Projects & Architectural Gallery
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight max-w-3xl">
            Ghanaian Construction & Architectural Reference Gallery
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Filter by residential, commercial, structural, or finishing categories and click any
            photograph to inspect it full screen.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-white border border-slate-200 p-5 flex items-start gap-3 text-sm text-[#64748B]">
            <Info className="w-5 h-5 text-[#D4A437] shrink-0 mt-0.5" />
            <p>
              <strong>Gallery Disclosure:</strong> No completed F.K Construction Ltd projects have
              been fabricated. The images below are illustrative Ghanaian architectural and site
              photographs demonstrating how genuine company project photos will be showcased once
              supplied.
            </p>
          </div>

          <GallerySection />

          <div className="bg-[#101D2C] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-display text-2xl font-bold text-white">
                Planning a Similar Residential or Commercial Build?
              </h2>
              <p className="text-sm text-slate-300">
                Share your plot location and construction stage to start a structured quotation
                enquiry.
              </p>
            </div>
            <AppLink
              to="/quote"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request a Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
