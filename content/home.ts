import type { HomeContent } from '@/types/content';

export const homeContent: HomeContent = {
  hero: {
    eyebrow: 'Pharmaceutical Importer & Exporter',
    title: 'Zareen Pharmaceuticals',
    subtitle: 'Pharmaceutical trade built on clarity, from Pakistan to international markets.',
    description:
      'We connect pharmaceutical distributors, wholesalers, manufacturers, and international suppliers through transparent importing, exporting, sourcing, and distribution support — with Pakistan as our primary market.',
    primaryCta: { label: 'Start a business inquiry', href: '/contact-us' },
    secondaryCta: { label: 'Explore our products', href: '/products' },
    highlights: [
      'Primary market: Pakistan',
      'Pharmaceutical importing and exporting',
      'Clear trade and manufacturing classification',
    ],
    panelTitle: 'Company at a glance',
    panelNote:
      'Every product we present is clearly labelled as offered for trade or, where confirmed, manufactured by Zareen Pharmaceuticals.',
  },
  overview: {
    eyebrow: 'Who we are',
    title: 'A focused pharmaceutical trading partner',
    paragraphs: [
      'Zareen Pharmaceuticals operates as a pharmaceutical importer and exporter with a primary market in Pakistan. Our work is centred on connecting pharmaceutical supply with the distributors, wholesalers, and businesses that serve local and international markets.',
      'We keep our business model transparent. Our role is pharmaceutical trade — importing, exporting, sourcing, and distribution-related coordination — and we present product information only when it is reliable, approved, and clearly classified.',
    ],
    facts: [
      { label: 'Business role', value: 'Pharmaceutical importer and exporter' },
      { label: 'Primary market', value: 'Pakistan' },
      { label: 'Business model', value: 'Import, export, sourcing, and trade' },
      { label: 'Who we work with', value: 'Distributors, wholesalers, manufacturers, and international suppliers' },
    ],
    cta: { label: 'Learn about our company', href: '/about-us' },
  },
  activities: {
    eyebrow: 'What we do',
    title: 'Business activities shaped around pharmaceutical trade',
    description:
      'Our activities focus on moving pharmaceutical products between suppliers, manufacturers, and market partners with clear coordination and communication.',
    items: [
      {
        title: 'Pharmaceutical importing',
        description:
          'We source pharmaceutical products from international suppliers and coordinate import requirements for the Pakistani market.',
        icon: 'globe',
      },
      {
        title: 'Pharmaceutical exporting',
        description:
          'We work with international buyers to support the export of pharmaceutical products from Pakistan.',
        icon: 'package',
      },
      {
        title: 'Product sourcing',
        description:
          'We help partners identify product options based on their market requirements, target specifications, and documentation needs.',
        icon: 'search',
      },
      {
        title: 'Distribution support',
        description:
          'We coordinate with distribution partners to connect product supply with wholesale and market channels.',
        icon: 'truck',
      },
    ],
  },
  featured: {
    eyebrow: 'Product portfolio',
    title: 'Featured pharmaceutical products',
    description:
      'A selection of products from our portfolio. Each entry is clearly classified as offered for trade or manufactured by Zareen Pharmaceuticals, with verified details shown only when approved.',
    emptyTitle: 'Our product portfolio is being updated',
    emptyDescription:
      'Approved product listings are being added to our portfolio. Contact our team to discuss your sourcing, distribution, or partnership requirements.',
    cta: { label: 'View all products', href: '/products' },
  },
  whyChoose: {
    eyebrow: 'Our approach',
    title: 'Why choose Zareen Pharmaceuticals?',
    description:
      'Our approach is built on clarity, reliable communication, and a practical understanding of how pharmaceutical trade works.',
    items: [
      {
        title: 'Transparent product classification',
        description:
          'Every product entry states whether it is offered for trade or manufactured by Zareen Pharmaceuticals, so partners know exactly what they are reviewing.',
        icon: 'check',
      },
      {
        title: 'Pakistan market focus',
        description:
          'We concentrate on the Pakistani pharmaceutical market while supporting international sourcing and export needs.',
        icon: 'globe',
      },
      {
        title: 'Clear communication',
        description:
          'We respond to business inquiries with straightforward information and a clear next step.',
        icon: 'chat',
      },
      {
        title: 'Verified information only',
        description:
          'We share regulatory, quality, or product details only when they are verified, relevant, and available for the specific product.',
        icon: 'shield',
      },
      {
        title: 'Partnership-minded approach',
        description:
          'We work with distributors, wholesalers, manufacturers, and international suppliers based on the needs of each product and market.',
        icon: 'users',
      },
    ],
  },
  partnership: {
    eyebrow: 'Partnerships',
    title: 'A practical partnership approach',
    description:
      'Whether you are looking for a sourcing partner in Pakistan or exploring distribution opportunities, we welcome a direct conversation about your requirements.',
    primaryCta: { label: 'Explore business partnerships', href: '/business-partnerships' },
    secondaryCta: { label: 'Contact our team', href: '/contact-us' },
  },
  callToAction: {
    eyebrow: 'Next step',
    title: 'Ready to discuss a pharmaceutical trade opportunity?',
    description:
      'Tell us about your company, the products you are looking for, and how you would like to work together. Our team will review your inquiry and respond with the appropriate next step.',
    primaryCta: { label: 'Send a business inquiry', href: '/contact-us' },
    secondaryCta: { label: 'Read our quality commitments', href: '/quality-compliance' },
  },
};
