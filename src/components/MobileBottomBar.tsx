import React from 'react';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { AppLink } from '../context/RouterContext';

export function MobileBottomBar() {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${COMPANY_CONFIG.name}, I would like to enquire about a construction project.`
  );

  return (
    <nav
      aria-label="Quick Mobile Actions"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#101D2C] border-t border-[#24374E] grid grid-cols-3"
    >
      <a
        href={COMPANY_CONFIG.telephoneHref}
        className="flex items-center justify-center gap-2 text-xs font-semibold text-white hover:bg-[#192B40] transition-colors border-r border-[#24374E] whitespace-nowrap"
      >
        <Phone className="w-4 h-4 text-[#D4A437]" />
        <span>Call</span>
      </a>
      <a
        href={quickWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 text-xs font-semibold text-white hover:bg-[#192B40] transition-colors border-r border-[#24374E] whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 text-[#D4A437]" />
        <span>WhatsApp</span>
      </a>
      <AppLink
        to="/quote"
        className="flex items-center justify-center gap-2 text-xs font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c] transition-colors whitespace-nowrap"
      >
        <FileText className="w-4 h-4" />
        <span>Get a Quote</span>
      </AppLink>
    </nav>
  );
}
