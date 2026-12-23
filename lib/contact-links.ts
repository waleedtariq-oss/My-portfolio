export function getMailtoHref(email?: string): string | null {
  if (!email) return null;
  const value = email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return null;
  return `mailto:${value}`;
}

export function getWhatsAppHref(number?: string): string | null {
  if (!number) return null;
  const digits = number.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) return null;
  return `https://wa.me/${digits}`;
}

export function getTelHref(phone?: string): string | null {
  if (!phone) return null;
  const digits = phone.replace(/[^\d+]/g, '');
  if (digits.replace(/\D/g, '').length < 7) return null;
  return `tel:${digits}`;
}
