import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { getInquiryIssueDetails, inquirySchema } from '@/lib/inquiry-schema';
import {
  buildInquiryEmail,
  checkRateLimit,
  createFormToken,
  resetRateLimitStore,
  verifyFormToken,
} from '@/lib/inquiry-server';
import type { InquiryPayload } from '@/types/inquiry';

const validInquiry: InquiryPayload = {
  fullName: 'Ayesha Khan',
  companyName: 'Example Pharma Distributors',
  email: 'ayesha.khan@example.com',
  phone: '+92 300 0000000',
  inquiryType: 'distributor',
  message: 'We are interested in distributing your product portfolio in our region.',
  website: '',
  formToken: 'placeholder',
};

describe('inquiry schema', () => {
  it('accepts a valid payload and trims fields', () => {
    const result = inquirySchema.safeParse({
      ...validInquiry,
      fullName: '  Ayesha Khan  ',
      phone: '   ',
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.fullName).toBe('Ayesha Khan');
      expect(result.data.phone).toBeUndefined();
    }
  });

  it('reports field-level errors for missing or invalid values', () => {
    const result = inquirySchema.safeParse({
      fullName: 'A',
      companyName: '',
      email: 'not-an-email',
      phone: 'abc123',
      inquiryType: 'unknown',
      message: 'too short',
      website: '',
      formToken: '',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const { fieldErrors } = getInquiryIssueDetails(result.error);
      expect(Object.keys(fieldErrors).sort()).toEqual([
        'companyName',
        'email',
        'fullName',
        'inquiryType',
        'message',
        'phone',
      ]);
    }
  });

  it('rejects unknown fields', () => {
    const result = inquirySchema.safeParse({ ...validInquiry, extra: 'value' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(getInquiryIssueDetails(result.error).hasUnknownKeys).toBe(true);
    }
  });
});

describe('form token', () => {
  beforeEach(() => {
    process.env.INQUIRY_FORM_SECRET = 'unit-test-form-secret';
  });

  afterEach(() => {
    delete process.env.INQUIRY_FORM_SECRET;
  });

  it('verifies a token after the minimum age', () => {
    const issuedAt = Date.now();
    const token = createFormToken(issuedAt);
    expect(token).toBeTruthy();
    expect(verifyFormToken(token!, issuedAt + 4_000)).toBe(true);
  });

  it('rejects too-new, expired, and tampered tokens', () => {
    const issuedAt = Date.now();
    const token = createFormToken(issuedAt)!;
    expect(verifyFormToken(token, issuedAt + 1_000)).toBe(false);
    expect(verifyFormToken(token, issuedAt + 25 * 60 * 60 * 1000)).toBe(false);
    expect(verifyFormToken(`${token}0`, issuedAt + 4_000)).toBe(false);
    expect(verifyFormToken('not-a-token', issuedAt + 4_000)).toBe(false);
  });

  it('returns null when production secret is missing', () => {
    delete process.env.INQUIRY_FORM_SECRET;
    const previous = process.env.NODE_ENV;
    (process.env as Record<string, string | undefined>).NODE_ENV = 'production';
    try {
      expect(createFormToken()).toBeNull();
      expect(verifyFormToken('1234567890123.abc')).toBe(false);
    } finally {
      (process.env as Record<string, string | undefined>).NODE_ENV = previous;
    }
  });
});

describe('inquiry email content', () => {
  it('sanitizes the subject and escapes HTML in the body', () => {
    const email = buildInquiryEmail({
      ...validInquiry,
      companyName: 'Evil\r\nBcc: victim@example.com <script>',
      message: 'Hello <b>there</b>\r\nSecond line with a sufficiently long message.',
    });
    expect(email.subject).not.toMatch(/[\r\n]/);
    expect(email.text).toContain('Hello <b>there</b>');
    expect(email.html).not.toContain('<script>');
    expect(email.html).toContain('&lt;script&gt;');
    expect(email.html).toContain('&lt;b&gt;there&lt;/b&gt;');
  });
});

describe('rate limit', () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  it('allows five attempts per window then blocks with retry guidance', () => {
    const now = 1_000_000;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      expect(checkRateLimit('client-a', now + attempt).allowed).toBe(true);
    }
    const blocked = checkRateLimit('client-a', now + 10);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
    expect(checkRateLimit('client-b', now + 10).allowed).toBe(true);
    expect(checkRateLimit('client-a', now + 10 * 60 * 1000 + 1).allowed).toBe(true);
  });
});
