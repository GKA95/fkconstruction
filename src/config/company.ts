export const COMPANY_CONFIG = {
  name: 'F.K Construction Ltd',
  shortName: 'F.K Construction',
  industry: 'Building and Construction Contracting',
  location: 'Ashaiman, Greater Accra, Ghana',
  postalAddress: 'P.O. Box 84, AS-Ashaiman, Ghana',
  telephoneDisplay: '+233 24 488 1518',
  telephoneHref: 'tel:+233244881518',
  whatsappNumber:
    (typeof import.meta !== 'undefined' &&
      (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_WHATSAPP_NUMBER) ||
    '233244881518',
  whatsappDisplay: '+233 24 488 1518',
  slogan: 'Building Today. Shaping Tomorrow.',
  businessReferenceUrl: 'https://www.ghanayello.com/company/39186/FK_Construction_Ltd',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Ashaiman%2C%20Greater%20Accra%2C%20Ghana&t=&z=13&ie=UTF8&iwloc=&output=embed',
  mapsSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Ashaiman%2C+Greater+Accra%2C+Ghana',
  demoModeDefault: true,
  developer: {
    name: 'NexaFlow Technologies',
    url: 'https://nexaflow-technologies.vercel.app/',
  },
} as const;
