import { contactContent } from '@/content/contact';
import { getMailtoHref, getTelHref, getWhatsAppHref } from '@/lib/contact-links';
import type { ContactInfo } from '@/types/content';
import { Icon } from '@/components/ui';

const methodLinkClasses =
  'inline-flex min-h-11 items-center gap-2 rounded-lg text-base font-semibold text-navy underline underline-offset-4 transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2';

export function ContactMethods({ contact }: { contact: ContactInfo }) {
  const mailto = getMailtoHref(contact.email);
  const whatsapp = getWhatsAppHref(contact.whatsappNumber);
  const tel = getTelHref(contact.phone);
  const hasDirectContact = Boolean(mailto || whatsapp || tel || contact.address);

  return (
    <div>
      <p className="text-base leading-8 text-ink">{contactContent.detailsDescription}</p>

      {hasDirectContact ? (
        <ul className="mt-6 space-y-4">
          {mailto && contact.email ? (
            <li className="rounded-2xl border border-light bg-white p-5 shadow-card">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-navy">
                  <Icon name="mail" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">Email</p>
                  <a href={mailto} className={`${methodLinkClasses} mt-1 break-all`}>
                    {contact.email}
                  </a>
                </div>
              </div>
            </li>
          ) : null}

          {whatsapp && contact.whatsappNumber ? (
            <li className="rounded-2xl border border-light bg-white p-5 shadow-card">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-navy">
                  <Icon name="chat" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">WhatsApp</p>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${methodLinkClasses} mt-1`}
                  >
                    {contact.whatsappNumber}
                  </a>
                </div>
              </div>
            </li>
          ) : null}

          {tel && contact.phone ? (
            <li className="rounded-2xl border border-light bg-white p-5 shadow-card">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-navy">
                  <Icon name="phone" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">Phone</p>
                  <a href={tel} className={`${methodLinkClasses} mt-1`}>
                    {contact.phone}
                  </a>
                </div>
              </div>
            </li>
          ) : null}

          {contact.address ? (
            <li className="rounded-2xl border border-light bg-light p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">Address</p>
              <p className="mt-1 text-base leading-7 text-ink">{contact.address}</p>
            </li>
          ) : null}
        </ul>
      ) : (
        <div className="mt-6 rounded-2xl border border-light bg-light p-6">
          <p className="text-base leading-8 text-ink">{contactContent.pendingContactMessage}</p>
        </div>
      )}
    </div>
  );
}
