import type { PartnershipsContent } from '@/types/content';

export const partnershipsContent: PartnershipsContent = {
  intro: {
    eyebrow: 'Business Partnerships',
    title: 'Work with Zareen Pharmaceuticals',
    description:
      'We welcome conversations with distributors, wholesalers, manufacturers, and international suppliers who are looking for a clear, practical pharmaceutical trade partner in Pakistan.',
  },
  audiences: {
    title: 'Who we work with',
    description:
      'Our partnership approach is shaped around the role each business plays in the pharmaceutical supply chain.',
    items: [
      {
        title: 'Distributors',
        description:
          'We work with pharmaceutical distributors seeking product sourcing and clear classification information for their market. Share your territory, product interests, and distribution requirements.',
        icon: 'truck',
      },
      {
        title: 'Wholesalers',
        description:
          'Wholesalers can contact us about product availability, sourcing requirements, and distribution-related coordination. Tell us which products and markets you are exploring.',
        icon: 'package',
      },
      {
        title: 'Manufacturers',
        description:
          'If you are a manufacturer looking for an importing, exporting, or distribution partner in Pakistan, we are open to discussing opportunities that fit our trade model.',
        icon: 'globe',
      },
      {
        title: 'International suppliers',
        description:
          'International suppliers can introduce their portfolios to a partner focused on the Pakistani market. We welcome clear product information, approved documentation, and details about your target markets.',
        icon: 'users',
      },
    ],
  },
  process: {
    title: 'How a partnership conversation works',
    description:
      'We keep the first steps simple so both sides can quickly understand whether there is a fit.',
    steps: [
      {
        title: 'Introduction',
        description: 'Share your company profile, market focus, and areas of interest.',
      },
      {
        title: 'Fit discussion',
        description:
          'We explore whether your product or distribution needs align with our trade activities and market.',
      },
      {
        title: 'Documentation and next steps',
        description:
          'If there is a potential fit, we discuss available product information and the documentation required to proceed.',
      },
    ],
  },
  note: 'Partnership discussions are based on confirmed capabilities and verified product information. We do not claim registrations, approvals, or certifications unless they have been verified for a specific product or activity.',
  callToAction: {
    eyebrow: 'Partnership inquiry',
    title: 'Start a partnership conversation',
    description:
      'Tell us about your business, the products you work with, and the opportunity you would like to explore. We will review your inquiry and respond with a clear next step.',
    primaryCta: { label: 'Start a partnership inquiry', href: '/contact-us' },
    secondaryCta: { label: 'Review our services', href: '/our-services' },
  },
};
