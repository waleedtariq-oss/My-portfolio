import type { NavItem } from '@/types/content';

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Products', href: '/products' },
  { label: 'Our Services', href: '/our-services' },
  { label: 'Quality & Compliance', href: '/quality-compliance' },
  { label: 'Business Partnerships', href: '/business-partnerships' },
  { label: 'Contact Us', href: '/contact-us' },
];

export const primaryPageRoutes = navigation.map((item) => item.href);
