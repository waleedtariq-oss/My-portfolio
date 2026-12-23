import { contactContent } from '@/content/contact';
import { getMailtoHref, getTelHref, getWhatsAppHref } from '@/lib/contact-links';
import type { ContactInfo } from '@/types/content';
import { Icon } from '@/components/ui';

const linkClasses =
  'inline-flex min-h-9 items-center gap-2 rounded-sm font-medium text-navy underline underline-offset-4 transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2';

export function ContactFallback({
  contact,
  lead = 'Prefer to contact us directly?',
}: {
  contact: ContactInfo;
  lead?: string;
}) {
  const mailto = getMailtoHref(contact.email);
  const whatsapp = getWhatsAppHref(contact.whatsappNumber);
  const tel = getTelHref(contact.phone);
  const hasDirectContact = Boolean(mailto || whatsapp || tel);

  return (
    <div className="mt-4 rounded-xl border border-light bg-light p-4">
      <p className="text-sm font-semibold text-navy">{hasDirectContact ? lead : 'Direct contact details'}</p>
      {hasDirectContact ? (
        <ul className="mt-2 space-y-2 text-sm">
          {mailto && contact.email ? (
            <li>
              <a href={mailto} className={linkClasses}>
                <Icon name="mail" className="h-4 w-4" />
                <span>{contact.email}</span>
              </a>
            </li>
          ) : null}
          {whatsapp && contact.whatsappNumber ? (
            <li>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClasses}
              >
                <Icon name="chat" className="h-4 w-4" />
                <span>WhatsApp: {contact.whatsappNumber}</span>
              </a>
            </li>
          ) : null}
          {tel && contact.phone ? (
            <li>
              <a href={tel} className={linkClasses}>
                <Icon name="phone" className="h-4 w-4" />
                <span>{contact.phone}</span>
              </a>
            </li>
          ) : null}
        </ul>
      ) : (
        <p className="mt-1 text-sm leading-7 text-ink">{contactContent.pendingContactMessage}</p>
      )}
    </div>
  );
}
