import type { ProductsContent } from '@/types/content';

export const productsContent: ProductsContent = {
  intro: {
    eyebrow: 'Products',
    title: 'Pharmaceutical product portfolio',
    description:
      'Browse our portfolio by product category. Every entry is classified as offered for trade or manufactured by Zareen Pharmaceuticals, with verified details shown only when approved.',
  },
  categoryNavLabel: 'Jump to a product category',
  emptyTitle: 'Our product portfolio is being updated',
  emptyDescription:
    'Approved product listings are being added to our portfolio. In the meantime, contact our team to discuss your sourcing, distribution, or partnership requirements.',
  emptyCta: { label: 'Submit a business inquiry', href: '/contact-us' },
  detailsTitle: 'Verified details',
  classificationLabels: {
    trade: 'Offered for Trade',
    manufactured: 'Manufactured by Zareen Pharmaceuticals',
  },
  callToAction: {
    eyebrow: 'Product inquiries',
    title: 'Looking for a specific pharmaceutical product?',
    description:
      'Tell us the product, market, and requirements you have in mind. Our team will review your inquiry and respond with the appropriate next step.',
    primaryCta: { label: 'Send a product inquiry', href: '/contact-us' },
    secondaryCta: { label: 'Explore our services', href: '/our-services' },
  },
};
