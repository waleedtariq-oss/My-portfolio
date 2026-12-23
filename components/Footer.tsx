import Link from 'next/link';
import { navigation } from '@/content/navigation';
import { siteConfig } from '@/content/site';
import { getMailtoHref, getTelHref, getWhatsAppHref } from '@/lib/contact-links';
import type { ContactInfo } from '@/types/content';
import { Container, Icon } from '@/components/ui';

const footerLinkClasses =
  'rounded-sm text-sm text-white/85 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-navy';

export function Footer({ contact }: { contact: ContactInfo }) {
  const mailto = getMailtoHref(contact.email);
  const whatsapp = getWhatsAppHref(contact.whatsappNumber);
  const tel = getTelHref(contact.phone);
  const hasDirectContact = Boolean(mailto || whatsapp || tel || contact.address);

  return (
    <footer className="border-t border-white/10 bg-navy text-white">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-lg font-bold text-navy"
              >
                Z
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-green" />
              </span>
              <div>
                <p className="text-base font-semibold text-white">{siteConfig.name}</p>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                  {siteConfig.role}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/85">{siteConfig.description}</p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Explore</h2>
            <nav aria-label="Footer navigation" className="mt-4">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-1 lg:grid-cols-1">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={`${footerLinkClasses} inline-flex min-h-9 items-center`}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Contact</h2>
            <div className="mt-4 space-y-3 text-sm leading-6 text-white/85">
              {mailto && contact.email ? (
                <p>
                  <a href={mailto} className={`${footerLinkClasses} inline-flex items-center gap-2`}>
                    <Icon name="mail" className="h-4 w-4" />
                    <span>{contact.email}</span>
                  </a>
                </p>
              ) : null}
              {whatsapp && contact.whatsappNumber ? (
                <p>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${footerLinkClasses} inline-flex items-center gap-2`}
                  >
                    <Icon name="chat" className="h-4 w-4" />
                    <span>WhatsApp: {contact.whatsappNumber}</span>
                  </a>
                </p>
              ) : null}
              {tel && contact.phone ? (
                <p>
                  <a href={tel} className={`${footerLinkClasses} inline-flex items-center gap-2`}>
                    <Icon name="phone" className="h-4 w-4" />
                    <span>{contact.phone}</span>
                  </a>
                </p>
              ) : null}
              {contact.address ? <p className="text-white/85">{contact.address}</p> : null}
              {!hasDirectContact ? (
                <p>
                  Direct contact details are being finalised. Please use our{' '}
                  <Link href="/contact-us" className={`${footerLinkClasses} font-semibold text-white`}>
                    contact form
                  </Link>{' '}
                  to reach the team.
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-xs leading-6 text-white/75 sm:flex sm:items-center sm:justify-between sm:gap-4">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Pharmaceutical importing, exporting, and trade — primary market: {siteConfig.primaryMarket}.</p>
        </div>
      </Container>
    </footer>
  );
}
