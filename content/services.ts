import type { ServicesContent } from '@/types/content';

export const servicesContent: ServicesContent = {
  intro: {
    eyebrow: 'Our Services',
    title: 'Pharmaceutical trade services built around clear execution',
    description:
      'Zareen Pharmaceuticals supports pharmaceutical importing, exporting, sourcing, and distribution-related coordination, with a primary focus on the Pakistani market.',
  },
  services: {
    title: 'How we support trade partners',
    description:
      'Our services reflect our role as a pharmaceutical importer and exporter. We focus on practical coordination between suppliers, manufacturers, and market partners.',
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
          'We help partners identify product options based on market requirements, target specifications, and documentation needs.',
        icon: 'search',
      },
      {
        title: 'Distribution and supply support',
        description:
          'We support distribution-related coordination, connecting suppliers and manufacturers with distribution partners.',
        icon: 'truck',
      },
      {
        title: 'Supplier and buyer coordination',
        description:
          'We act as a clear point of coordination between suppliers, manufacturers, distributors, and wholesale buyers.',
        icon: 'users',
      },
    ],
  },
  process: {
    title: 'A straightforward way to work with us',
    description:
      'Every requirement is different, but our process is designed to stay clear and practical from the first conversation.',
    steps: [
      {
        title: 'Share your requirements',
        description: 'Tell us what product, market, or partnership you are exploring.',
      },
      {
        title: 'Review and clarify',
        description:
          'We review the request and clarify specifications, documentation needs, and commercial expectations.',
      },
      {
        title: 'Align the right parties',
        description:
          'Where appropriate, we identify sourcing or partnership options that match the requirement.',
      },
      {
        title: 'Coordinate next steps',
        description:
          'We keep communication clear as the trade or distribution process moves forward.',
      },
    ],
  },
  note: 'Our services reflect our role as a pharmaceutical importer and exporter. We do not describe products as manufactured by Zareen Pharmaceuticals unless that classification is confirmed and shown on the product entry.',
  callToAction: {
    eyebrow: 'Start a conversation',
    title: 'Discuss your import, export, or sourcing requirements',
    description:
      'Share the product, market, and timeline you are working with. Our team will review your inquiry and respond with the appropriate next step.',
    primaryCta: { label: 'Discuss your requirements', href: '/contact-us' },
    secondaryCta: { label: 'Explore partnership options', href: '/business-partnerships' },
  },
};
