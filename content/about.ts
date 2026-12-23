import type { AboutContent } from '@/types/content';

export const aboutContent: AboutContent = {
  intro: {
    eyebrow: 'About Us',
    title: 'A transparent pharmaceutical trading partner',
    description:
      'Zareen Pharmaceuticals is a pharmaceutical importer and exporter with a primary market in Pakistan. Our work is built around clear information, practical communication, and responsible product presentation.',
  },
  background: {
    title: 'Our background',
    paragraphs: [
      'Zareen Pharmaceuticals is a pharmaceutical importer and exporter with a primary market in Pakistan. We work with distributors, wholesalers, manufacturers, and international suppliers to connect pharmaceutical supply with market needs.',
      'Our business is focused on trade: importing, exporting, sourcing, and distribution-related activities. We present our product portfolio with clear classifications so partners can distinguish products offered for trade from products manufactured by Zareen Pharmaceuticals.',
      'Where regulatory, quality, or product details are shared, they are limited to information that has been verified for that product. We do not invent registrations, licenses, certifications, approvals, or credentials.',
    ],
  },
  facts: [
    { label: 'Business role', value: 'Pharmaceutical importer and exporter' },
    { label: 'Primary market', value: 'Pakistan' },
    { label: 'Focus', value: 'Pharmaceutical trade and distribution-related services' },
    { label: 'Partners', value: 'Distributors, wholesalers, manufacturers, and international suppliers' },
  ],
  vision: {
    title: 'Our vision',
    text: 'To be a dependable pharmaceutical trading partner for businesses in Pakistan and international markets, recognised for clear communication and responsible product presentation.',
  },
  mission: {
    title: 'Our mission',
    text: 'To connect pharmaceutical supply with the businesses that need it through transparent trade practices, accurate product information, and responsive business relationships.',
  },
  philosophy: {
    title: 'Our business philosophy',
    description:
      'Our philosophy is simple: build trust by being clear about what we do, what we offer, and what has been verified.',
    items: [
      {
        title: 'Clarity over claims',
        description: 'We share only information that can be substantiated and approved for publication.',
        icon: 'check',
      },
      {
        title: 'Responsible presentation',
        description:
          'We do not make unsupported therapeutic, medical, or efficacy claims, and we do not imply certifications or approvals that have not been confirmed.',
        icon: 'shield',
      },
      {
        title: 'Consistent communication',
        description:
          'We aim to build working relationships through clear expectations and timely, straightforward responses.',
        icon: 'chat',
      },
      {
        title: 'Pakistan market focus',
        description:
          'We prioritise the needs of the Pakistani market while staying open to international collaboration and export opportunities.',
        icon: 'globe',
      },
    ],
  },
  callToAction: {
    eyebrow: 'Work with us',
    title: 'Let us discuss how we can work together',
    description:
      'Whether you are a distributor, wholesaler, manufacturer, or international supplier, we welcome a direct conversation about your requirements.',
    primaryCta: { label: 'Contact our team', href: '/contact-us' },
    secondaryCta: { label: 'Explore our services', href: '/our-services' },
  },
};
