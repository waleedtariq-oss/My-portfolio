import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { Resend } from 'resend';
import { INQUIRY_TYPE_LABELS, type InquiryPayload } from '@/types/inquiry';

const MIN_TOKEN_AGE_MS = 3_000;
const MAX_TOKEN_AGE_MS = 24 * 60 * 60 * 1000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 5;
const RATE_LIMIT_MAX_KEYS = 5_000;
const DEV_FORM_SECRET = 'zareen-local-development-only-inquiry-secret';

export function getFormSecret(): string | null {
  const configured = process.env.INQUIRY_FORM_SECRET?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV !== 'production') return DEV_FORM_SECRET;
  return null;
}

function signTimestamp(timestamp: number, secret: string): string {
  return createHmac('sha256', secret).update(String(timestamp)).digest('hex');
}

/** Returns null in production when INQUIRY_FORM_SECRET has not been configured. */
export function createFormToken(now = Date.now()): string | null {
  const secret = getFormSecret();
  if (!secret) return null;
  return `${now}.${signTimestamp(now, secret)}`;
}

export function verifyFormToken(token: string, now = Date.now()): boolean {
  const secret = getFormSecret();
  if (!secret) return false;

  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [timestampPart, signature] = parts;
  if (!/^\d{10,}$/.test(timestampPart) || !/^[a-f0-9]{64}$/i.test(signature)) return false;

  const timestamp = Number(timestampPart);
  if (!Number.isSafeInteger(timestamp)) return false;
  const age = now - timestamp;
  if (age < MIN_TOKEN_AGE_MS || age > MAX_TOKEN_AGE_MS) return false;

  const expected = Buffer.from(signTimestamp(timestamp, secret), 'hex');
  const received = Buffer.from(signature, 'hex');
  return received.length === expected.length && timingSafeEqual(received, expected);
}

export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true;

  const allowed = new Set<string>();
  try {
    allowed.add(new URL(request.url).origin);
  } catch {
    // Ignore malformed request URL.
  }
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    try {
      allowed.add(new URL(configured).origin);
    } catch {
      // Ignore malformed configuration; request origin check still applies.
    }
  }
  return allowed.has(origin);
}

interface RateLimitEntry {
  attempts: number[];
}

const rateLimitStore = new Map<string, RateLimitEntry>();

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

/** Best-effort, per-instance, in-memory limit keyed by a one-way client hash. */
export function checkRateLimit(key: string, now = Date.now()): RateLimitResult {
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const existing = rateLimitStore.get(key);
  const attempts = (existing?.attempts ?? []).filter((timestamp) => timestamp > cutoff);

  if (attempts.length >= RATE_LIMIT_MAX_ATTEMPTS) {
    rateLimitStore.set(key, { attempts });
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((attempts[0] + RATE_LIMIT_WINDOW_MS - now) / 1000)),
    };
  }

  attempts.push(now);
  rateLimitStore.delete(key);
  rateLimitStore.set(key, { attempts });

  if (rateLimitStore.size > RATE_LIMIT_MAX_KEYS) {
    const oldestKey = rateLimitStore.keys().next().value;
    if (oldestKey) rateLimitStore.delete(oldestKey);
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function getClientHash(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const ip = forwarded || request.headers.get('x-real-ip')?.trim() || 'unknown';
  const salt = process.env.INQUIRY_FORM_SECRET?.trim() || DEV_FORM_SECRET;
  return createHash('sha256').update(`${salt}:${ip}`).digest('hex');
}

export function resetRateLimitStore(): void {
  rateLimitStore.clear();
}

function stripHeaderControlCharacters(value: string): string {
  return value.replace(/[\r\n\t\u0000-\u001F\u007F]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface InquiryEmailContent {
  subject: string;
  text: string;
  html: string;
}

export function buildInquiryEmail(inquiry: InquiryPayload): InquiryEmailContent {
  const typeLabel = INQUIRY_TYPE_LABELS[inquiry.inquiryType];
  const subject = stripHeaderControlCharacters(
    `New business inquiry: ${typeLabel} - ${inquiry.companyName}`,
  ).slice(0, 180);
  const rows: Array<[string, string]> = [
    ['Full name', inquiry.fullName],
    ['Company name', inquiry.companyName],
    ['Business email', inquiry.email],
    ...(inquiry.phone ? ([['Phone', inquiry.phone]] as Array<[string, string]>) : []),
    ['Inquiry type', typeLabel],
  ];

  const text = [
    'New business inquiry received from the Zareen Pharmaceuticals website.',
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    'Message:',
    inquiry.message,
  ].join('\n');

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><th align="left" style="padding:6px 12px 6px 0;color:#12345A;vertical-align:top;">${escapeHtml(label)}</th><td style="padding:6px 0;">${escapeHtml(value)}</td></tr>`,
    )
    .join('');

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;color:#263445;line-height:1.6;max-width:640px;">
  <h1 style="font-size:20px;color:#12345A;margin:0 0 16px;">New business inquiry</h1>
  <table role="presentation" style="border-collapse:collapse;width:100%;margin-bottom:20px;">${htmlRows}</table>
  <h2 style="font-size:16px;color:#12345A;margin:0 0 8px;">Message</h2>
  <p style="white-space:pre-wrap;margin:0;">${escapeHtml(inquiry.message)}</p>
</div>`;

  return { subject, text, html };
}

export interface DeliveryResult {
  delivered: boolean;
  providerId?: string;
}

export async function sendInquiryEmail(inquiry: InquiryPayload): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.INQUIRY_RECIPIENT_EMAIL?.trim();
  const from = process.env.INQUIRY_FROM_EMAIL?.trim();

  if (!apiKey || !recipient || !from) {
    console.error('[inquiry] email delivery is not configured');
    return { delivered: false };
  }

  const content = buildInquiryEmail(inquiry);

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [recipient],
      replyTo: inquiry.email,
      subject: content.subject,
      text: content.text,
      html: content.html,
    });

    if (error || !data?.id) {
      console.error('[inquiry] provider rejected message', {
        code: error?.name ?? 'unknown_provider_error',
      });
      return { delivered: false };
    }

    return { delivered: true, providerId: data.id };
  } catch (error) {
    console.error('[inquiry] provider request failed', {
      code: error instanceof Error ? error.name : 'unknown_error',
    });
    return { delivered: false };
  }
}
