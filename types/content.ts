export type IconName =
  | 'globe'
  | 'package'
  | 'search'
  | 'truck'
  | 'users'
  | 'shield'
  | 'document'
  | 'check'
  | 'chat'
  | 'mail'
  | 'phone'
  | 'menu'
  | 'close'
  | 'arrow-right';

export interface SiteConfig {
  name: string;
  shortName: string;
  role: string;
  primaryMarket: string;
  tagline: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ContactInfo {
  email?: string;
  phone?: string;
  whatsappNumber?: string;
  address?: string;
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface InfoCard {
  title: string;
  description: string;
  icon?: IconName;
}

export interface StepItem {
  title: string;
  description: string;
}

export interface PageIntro {
  eyebrow: string;
  title: string;
  description: string;
}

export interface CtaContent {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCta: LinkItem;
  secondaryCta?: LinkItem;
}

export type ProductClassification = 'trade' | 'manufactured';

export interface ProductImage {
  src: string;
  alt: string;
}

export interface VerifiedDetail {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  description: string;
  classification: ProductClassification;
  image?: ProductImage;
  verifiedDetails?: VerifiedDetail[];
  featured: boolean;
  displayOrder: number;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  description?: string;
  displayOrder: number;
  products: Product[];
}

export interface HomeContent {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    primaryCta: LinkItem;
    secondaryCta: LinkItem;
    highlights: string[];
    panelTitle: string;
    panelNote: string;
  };
  overview: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    facts: Array<{ label: string; value: string }>;
    cta: LinkItem;
  };
  activities: {
    eyebrow: string;
    title: string;
    description: string;
    items: InfoCard[];
  };
  featured: {
    eyebrow: string;
    title: string;
    description: string;
    emptyTitle: string;
    emptyDescription: string;
    cta: LinkItem;
  };
  whyChoose: {
    eyebrow: string;
    title: string;
    description: string;
    items: InfoCard[];
  };
  partnership: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: LinkItem;
    secondaryCta: LinkItem;
  };
  callToAction: CtaContent;
}

export interface AboutContent {
  intro: PageIntro;
  background: { title: string; paragraphs: string[] };
  facts: Array<{ label: string; value: string }>;
  vision: { title: string; text: string };
  mission: { title: string; text: string };
  philosophy: { title: string; description: string; items: InfoCard[] };
  callToAction: CtaContent;
}

export interface QualityContent {
  intro: PageIntro;
  commitments: { title: string; description: string; items: InfoCard[] };
  regulatory: { title: string; paragraphs: string[] };
  documentation: {
    title: string;
    description: string;
    items: InfoCard[];
    note: string;
  };
  callToAction: CtaContent;
}

export interface ServicesContent {
  intro: PageIntro;
  services: { title: string; description: string; items: InfoCard[] };
  process: { title: string; description: string; steps: StepItem[] };
  note: string;
  callToAction: CtaContent;
}

export interface PartnershipsContent {
  intro: PageIntro;
  audiences: { title: string; description: string; items: InfoCard[] };
  process: { title: string; description: string; steps: StepItem[] };
  note: string;
  callToAction: CtaContent;
}

export interface ProductsContent {
  intro: PageIntro;
  categoryNavLabel: string;
  emptyTitle: string;
  emptyDescription: string;
  emptyCta: LinkItem;
  detailsTitle: string;
  classificationLabels: Record<ProductClassification, string>;
  callToAction: CtaContent;
}

export interface ContactContent {
  intro: PageIntro;
  detailsTitle: string;
  detailsDescription: string;
  pendingContactMessage: string;
  formTitle: string;
  formDescription: string;
  requiredNote: string;
  privacyNote: string;
  submitLabel: string;
  submittingLabel: string;
  validationSummaryTitle: string;
  genericError: string;
  networkError: string;
  rejectedFallback: string;
  deliveryFailureTitle: string;
  successTitle: string;
  successNextSteps: string;
  unavailableTitle: string;
  unavailableMessage: string;
}
