import type { QualityContent } from '@/types/content';

export const qualityContent: QualityContent = {
  intro: {
    eyebrow: 'Quality & Compliance',
    title: 'Quality and compliance built on verified information',
    description:
      'In pharmaceutical trade, trust depends on accurate documentation and clear communication. This page explains our approach and commitments without claiming certifications or approvals that have not been confirmed.',
  },
  commitments: {
    title: 'Quality assurance commitments',
    description:
      'Our quality commitments focus on how we source, present, and communicate information about the products we trade.',
    items: [
      {
        title: 'Careful sourcing',
        description:
          'We evaluate sourcing relationships against product requirements and applicable documentation needs before presenting a product to partners.',
        icon: 'search',
      },
      {
        title: 'Clear product classification',
        description:
          'Every product is labelled as offered for trade or manufactured by Zareen Pharmaceuticals. We do not blur the distinction between the two.',
        icon: 'check',
      },
      {
        title: 'Verified information only',
        description:
          'We publish regulatory, quality, or product details only when they are verified and approved for the specific product.',
        icon: 'shield',
      },
      {
        title: 'Documentation coordination',
        description:
          'Where available, we coordinate relevant product documentation between suppliers and business partners.',
        icon: 'document',
      },
      {
        title: 'Responsible communication',
        description:
          'We do not make unsupported therapeutic, medical, or efficacy claims in product listings or business communications.',
        icon: 'chat',
      },
    ],
  },
  regulatory: {
    title: 'Regulatory standards and requirements',
    paragraphs: [
      'Zareen Pharmaceuticals does not publish specific registrations, licenses, certifications, or approvals unless they have been verified and approved for the product or activity concerned.',
      'The regulatory requirements that apply to a pharmaceutical product depend on the product, its origin, and its destination market. We aim to operate in line with applicable import, export, and distribution requirements in the markets we serve.',
      'For a specific product inquiry, our team can confirm which information and documentation are available and how they are handled. We do not represent unavailable or unverified documentation as complete.',
    ],
  },
  documentation: {
    title: 'Documentation information',
    description:
      'Documentation availability varies by product and supplier. For a specific inquiry, we confirm what is available before it is relied upon.',
    items: [
      {
        title: 'Product specifications',
        description: 'Available when provided by the manufacturer or supplier for the specific product.',
        icon: 'document',
      },
      {
        title: 'Certificates of analysis',
        description: 'Provided when supplied by the manufacturer or supplier and applicable to the batch or product.',
        icon: 'check',
      },
      {
        title: 'Regulatory or registration documents',
        description: 'Shared only where verified, approved, and applicable to the product and market.',
        icon: 'shield',
      },
      {
        title: 'Import and export documentation',
        description: 'Coordinated as required for the specific transaction and destination market.',
        icon: 'truck',
      },
    ],
    note: 'This page does not claim or imply that Zareen Pharmaceuticals holds any specific certification, manufacturing license, product registration, or regulatory approval.',
  },
  callToAction: {
    eyebrow: 'Documentation requests',
    title: 'Need clarity on product documentation?',
    description:
      'Tell us which product or market you are reviewing and what documentation you need. We will confirm what is available and the appropriate next step.',
    primaryCta: { label: 'Talk to us about documentation', href: '/contact-us' },
    secondaryCta: { label: 'View our products', href: '/products' },
  },
};
