import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${COMPANY_CONFIG.name}, I would like to make a construction enquiry.`
  );

  return (
    <div className="hidden lg:flex fixed bottom-6 right-6 z-30 flex-col items-end gap-3">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="w-11 h-11 bg-white text-[#101D2C] border border-slate-300 shadow-md hover:bg-[#F8F7F3] transition-colors flex items-center justify-center"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <a
        href={quickWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (Provisional)"
        className="inline-flex items-center gap-2.5 px-4 py-3 bg-[#101D2C] text-white border border-[#D4A437] shadow-lg hover:bg-[#192B40] transition-colors text-sm font-medium whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 text-[#D4A437]" />
        <span>WhatsApp Enquiry</span>
      </a>
    </div>
  );
}
