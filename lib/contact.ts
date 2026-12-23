import type { ContactInfo } from '@/types/content';
import { getMailtoHref, getWhatsAppHref } from '@/lib/contact-links';

function clean(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

/**
 * Public contact details come from approved deployment configuration so that no
 * unverified phone number or email address is invented in source code.
 */
export function getContactInfo(): ContactInfo {
  const email = clean(process.env.CONTACT_EMAIL);
  const phone = clean(process.env.CONTACT_PHONE);
  const whatsappNumber = clean(process.env.WHATSAPP_NUMBER);
  const address = clean(process.env.CONTACT_ADDRESS);

  return {
    email: getMailtoHref(email) ? email : undefined,
    phone: phone,
    whatsappNumber: getWhatsAppHref(whatsappNumber) ? whatsappNumber : undefined,
    address,
  };
}
