import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Info, MessageCircle } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface WhatsAppPreviewPanelProps {
  formattedMessage: string;
  onReset?: () => void;
  title?: string;
}

export function WhatsAppPreviewPanel({
  formattedMessage,
  onReset,
  title = 'Prepared WhatsApp Enquiry Message',
}: WhatsAppPreviewPanelProps) {
  const [isDemoMode, setIsDemoMode] = useState<boolean>(COMPANY_CONFIG.demoModeDefault);
  const [copied, setCopied] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(formattedMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback not critical
    }
  };

  return (
    <div className="bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A437]">
            {isDemoMode ? 'Demonstration Preview Mode' : 'Production WhatsApp Mode'}
          </p>
          <h3 className="font-display text-xl font-bold text-[#101D2C] mt-1">{title}</h3>
        </div>

        {/* Mode Switcher for Demonstration Inspection */}
        <div
          role="group"
          aria-label="Enquiry dispatch mode"
          className="inline-flex items-center bg-[#F8F7F3] border border-slate-200 p-1 self-start"
        >
          <button
            type="button"
            onClick={() => setIsDemoMode(true)}
            className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              isDemoMode ? 'bg-[#101D2C] text-white' : 'text-[#64748B] hover:text-[#101D2C]'
            }`}
          >
            Demo Preview
          </button>
          <button
            type="button"
            onClick={() => setIsDemoMode(false)}
            className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              !isDemoMode ? 'bg-[#101D2C] text-white' : 'text-[#64748B] hover:text-[#101D2C]'
            }`}
          >
            Production Mode
          </button>
        </div>
      </div>

      {/* Honest Delivery Notice */}
      <div className="flex items-start gap-3 bg-[#F8F7F3] border border-slate-200 p-4 text-sm text-[#101D2C]">
        <Info className="w-5 h-5 text-[#D4A437] shrink-0 mt-0.5" />
        {isDemoMode ? (
          <p>
            <strong>Demo Mode Notice:</strong> This preview shows the structured WhatsApp message
            generated from your inputs. No message has been automatically sent or stored, and the
            company has not been contacted. Switch to <strong>Production Mode</strong> to test
            continuing to WhatsApp ({COMPANY_CONFIG.whatsappDisplay}).
          </p>
        ) : (
          <p>
            <strong>Ready to Open WhatsApp:</strong> Your enquiry is formatted for WhatsApp (
            {COMPANY_CONFIG.whatsappDisplay}, provisional). Nothing is transmitted until you click{' '}
            <strong>Continue to WhatsApp</strong> and tap Send inside WhatsApp.
          </p>
        )}
      </div>

      {/* Formatted Message Box */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#64748B]">Message Preview</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#101D2C] hover:text-[#D4A437] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Message'}</span>
          </button>
        </div>
        <pre className="whitespace-pre-wrap font-sans text-sm bg-[#101D2C] text-slate-100 p-5 leading-relaxed border border-[#1E3148] overflow-x-auto">
          {formattedMessage}
        </pre>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="px-4 py-2.5 text-sm font-medium border border-slate-300 text-[#101D2C] hover:bg-[#F8F7F3] transition-colors cursor-pointer"
          >
            Edit Details
          </button>
        )}

        {!isDemoMode ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#D4A437] text-[#101D2C] hover:bg-[#c3942c] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Continue to WhatsApp</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setIsDemoMode(false)}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#101D2C] text-white hover:bg-[#192B40] transition-colors whitespace-nowrap cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#D4A437]" />
            <span>Enable Production WhatsApp Link</span>
          </button>
        )}
      </div>
    </div>
  );
}
