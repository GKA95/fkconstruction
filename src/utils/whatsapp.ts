import { COMPANY_CONFIG } from '../config/company';

export function validatePhoneNumber(input: string): { valid: boolean; message?: string } {
  const cleaned = input.replace(/[\s\-().]/g, '');
  if (!cleaned) {
    return { valid: false, message: 'Telephone number is required.' };
  }

  if (/^0\d{9}$/.test(cleaned)) {
    return { valid: true };
  }

  if (/^\+?233\d{9}$/.test(cleaned)) {
    return { valid: true };
  }

  if (/^\+\d{7,15}$/.test(cleaned)) {
    return { valid: true };
  }

  return {
    valid: false,
    message:
      'Enter a valid Ghanaian number (e.g. +233 24 488 1518 or 024 488 1518) or international number with country code (e.g. +44...).',
  };
}

export function validateOptionalEmail(input: string): { valid: boolean; message?: string } {
  const trimmed = input.trim();
  if (!trimmed) return { valid: true };
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, message: 'Enter a valid email address or leave this field blank.' };
  }
  return { valid: true };
}

export function buildWhatsAppUrl(message: string, targetNumber = COMPANY_CONFIG.whatsappNumber): string {
  const digitsOnly = targetNumber.replace(/\D/g, '');
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}

export interface QuotationPayload {
  customerName: string;
  telephone: string;
  email?: string;
  projectLocation: string;
  projectType: string;
  constructionStage: string;
  estimatedBudgetGhs: string;
  preferredStartDate: string;
  projectDescription: string;
}

export function formatQuotationWhatsAppMessage(data: QuotationPayload): string {
  const lines = [
    `Hello ${COMPANY_CONFIG.name},`,
    `I would like to request a construction quotation enquiry.`,
    ``,
    `*CLIENT DETAILS*`,
    `Name: ${data.customerName.trim()}`,
    `Telephone: ${data.telephone.trim()}`,
    ...(data.email?.trim() ? [`Email: ${data.email.trim()}`] : []),
    ``,
    `*PROJECT DETAILS*`,
    `Location: ${data.projectLocation.trim()}`,
    `Project Type: ${data.projectType}`,
    `Current Stage: ${data.constructionStage}`,
    `Estimated Budget (GHS): ${data.estimatedBudgetGhs || 'To be discussed'}`,
    `Preferred Start Date: ${data.preferredStartDate || 'Flexible / To be discussed'}`,
    ``,
    `*PROJECT DESCRIPTION*`,
    data.projectDescription.trim(),
    ``,
    `Submitted via F.K Construction Ltd Quotation Enquiry Form.`,
  ];
  return lines.join('\n');
}

export interface DiasporaPayload {
  fullName: string;
  countryOfResidence: string;
  phoneOrWhatsapp: string;
  projectLocationGhana: string;
  propertyType: string;
  estimatedBudget: string;
  preferredStartDate: string;
  projectDescription: string;
}

export function formatDiasporaWhatsAppMessage(data: DiasporaPayload): string {
  const lines = [
    `Hello ${COMPANY_CONFIG.name},`,
    `I am living abroad and would like to make a Diaspora Construction Enquiry.`,
    ``,
    `*CLIENT DETAILS*`,
    `Full Name: ${data.fullName.trim()}`,
    `Country of Residence: ${data.countryOfResidence.trim()}`,
    `Phone / WhatsApp: ${data.phoneOrWhatsapp.trim()}`,
    ``,
    `*PROJECT IN GHANA*`,
    `Location in Ghana: ${data.projectLocationGhana.trim()}`,
    `Property Type: ${data.propertyType}`,
    `Estimated Budget: ${data.estimatedBudget || 'To be discussed'}`,
    `Preferred Start Date: ${data.preferredStartDate || 'Flexible / To be discussed'}`,
    ``,
    `*PROJECT DESCRIPTION*`,
    data.projectDescription.trim(),
    ``,
    `Submitted via F.K Construction Ltd Diaspora Enquiry Channel.`,
  ];
  return lines.join('\n');
}

export interface ContactPayload {
  name: string;
  telephone: string;
  subject: string;
  message: string;
}

export function formatContactWhatsAppMessage(data: ContactPayload): string {
  return [
    `Hello ${COMPANY_CONFIG.name},`,
    `I have a general enquiry from your website.`,
    ``,
    `Name: ${data.name.trim()}`,
    `Telephone: ${data.telephone.trim()}`,
    `Topic: ${data.subject}`,
    ``,
    `Message:`,
    data.message.trim(),
  ].join('\n');
}
