import React from 'react';
import { Phone, MapPin, Mail, ArrowUpRight } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { SERVICE_CATEGORIES } from '../data/content';
import { AppLink } from '../context/RouterContext';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#101D2C] text-white border-t border-[#1E3148] pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-5">
            <AppLink to="/" className="inline-block">
              <BrandLogo variant="light" />
            </AppLink>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {COMPANY_CONFIG.slogan} A building and construction contracting business based in{' '}
              {COMPANY_CONFIG.location}.
            </p>

            <div className="space-y-3 pt-2 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4A437] shrink-0 mt-0.5" />
                <span>{COMPANY_CONFIG.location}</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#D4A437] shrink-0 mt-0.5" />
                <span>{COMPANY_CONFIG.postalAddress}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4A437] shrink-0" />
                <a
                  href={COMPANY_CONFIG.telephoneHref}
                  className="hover:text-[#D4A437] transition-colors font-medium tabular-nums"
                >
                  {COMPANY_CONFIG.telephoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white tracking-wide">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <AppLink to="/" className="hover:text-[#D4A437] transition-colors">
                  Home
                </AppLink>
              </li>
              <li>
                <AppLink to="/about" className="hover:text-[#D4A437] transition-colors">
                  About Us
                </AppLink>
              </li>
              <li>
                <AppLink to="/projects" className="hover:text-[#D4A437] transition-colors">
                  Projects & Gallery
                </AppLink>
              </li>
              <li>
                <AppLink to="/approach" className="hover:text-[#D4A437] transition-colors">
                  Our Approach
                </AppLink>
              </li>
              <li>
                <AppLink to="/diaspora" className="hover:text-[#D4A437] transition-colors">
                  Diaspora Enquiries
                </AppLink>
              </li>
              <li>
                <AppLink to="/resources" className="hover:text-[#D4A437] transition-colors">
                  Construction Resources
                </AppLink>
              </li>
              <li>
                <AppLink to="/faq" className="hover:text-[#D4A437] transition-colors">
                  Frequently Asked Questions
                </AppLink>
              </li>
              <li>
                <AppLink to="/contact" className="hover:text-[#D4A437] transition-colors">
                  Contact Us
                </AppLink>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white tracking-wide">
              Proposed Enquiry Categories
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {SERVICE_CATEGORIES.map((service) => (
                <li key={service.id}>
                  <AppLink
                    to={`/quote?type=${encodeURIComponent(service.title)}`}
                    className="hover:text-[#D4A437] transition-colors"
                  >
                    {service.title}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white tracking-wide">
              Start an Enquiry
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Share your plot location, scope, and timeline to prepare a structured quotation request.
            </p>
            <AppLink
              to="/quote"
              className="inline-flex items-center justify-center w-full px-4 py-3 text-sm font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c] transition-colors whitespace-nowrap"
            >
              Request a Quotation
            </AppLink>
            <a
              href={COMPANY_CONFIG.businessReferenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors pt-1"
            >
              <span>Public Directory Reference</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1E3148] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>© {currentYear} {COMPANY_CONFIG.name}. All rights reserved.</span>
            <span aria-hidden="true">·</span>
            <AppLink to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </AppLink>
            <span aria-hidden="true">·</span>
            <span>Client Demonstration Preview</span>
          </div>

          <p>
            Designed and Developed by{' '}
            <a
              href={COMPANY_CONFIG.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4A437] hover:underline font-medium"
            >
              {COMPANY_CONFIG.developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
