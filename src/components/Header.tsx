import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppLink, useRouter } from '../context/RouterContext';
import { BrandLogo } from './BrandLogo';

const DESKTOP_NAV = [
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Diaspora', to: '/diaspora' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact', to: '/contact' },
];

const MOBILE_DRAWER_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects & Gallery', to: '/projects' },
  { label: 'Our Approach', to: '/approach' },
  { label: 'Diaspora Enquiries', to: '/diaspora' },
  { label: 'Construction Resources', to: '/resources' },
  { label: 'Frequently Asked Questions', to: '/faq' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Request a Quotation', to: '/quote' },
  { label: 'Privacy Policy', to: '/privacy' },
];

export function Header() {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  return (
    <header className="lg:sticky lg:top-0 z-40 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <AppLink
          to="/"
          aria-label="F.K Construction Ltd Home"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A437]"
        >
          <BrandLogo variant="dark" />
        </AppLink>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {DESKTOP_NAV.map((item) => {
            const isActive =
              pathname === item.to || (item.to !== '/' && pathname.startsWith(`${item.to}/`));
            return (
              <AppLink
                key={item.to}
                to={item.to}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A437] ${
                  isActive
                    ? 'text-[#101D2C] font-semibold'
                    : 'text-[#64748B] hover:text-[#101D2C]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#D4A437]"
                  />
                )}
              </AppLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <AppLink
            to="/quote"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#101D2C] bg-[#D4A437] hover:bg-[#c3942c] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D2C]"
          >
            Request a Quote
          </AppLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#101D2C] border border-slate-200 hover:bg-[#F8F7F3] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1 shadow-lg"
        >
          {MOBILE_DRAWER_NAV.map((item) => {
            const isActive =
              pathname === item.to || (item.to !== '/' && pathname.startsWith(`${item.to}/`));
            return (
              <AppLink
                key={item.to}
                to={item.to}
                className={`block px-3 py-3 text-sm font-medium border-b border-slate-100 last:border-b-0 transition-colors ${
                  isActive
                    ? 'bg-[#F8F7F3] text-[#101D2C] font-semibold'
                    : 'text-[#64748B] hover:text-[#101D2C] hover:bg-[#F8F7F3]/60'
                }`}
              >
                {item.label}
              </AppLink>
            );
          })}
        </nav>
      )}
    </header>
  );
}
