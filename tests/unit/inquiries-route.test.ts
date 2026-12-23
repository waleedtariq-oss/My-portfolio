import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { sendMock } = vi.hoisted(() => ({ sendMock: vi.fn() }));

vi.mock('resend', () => ({
  Resend: class {
    emails = { send: sendMock };
  },
}));

import { POST, GET } from '@/app/api/inquiries/route';
import { createFormToken, resetRateLimitStore } from '@/lib/inquiry-server';

const ENDPOINT = 'http://localhost:3000/api/inquiries';

async function validBody(overrides: Record<string, unknown> = {}) {
  return {
    fullName: 'Ayesha Khan',
    companyName: 'Example Pharma Distributors',
    email: 'ayesha.khan@example.com',
    phone: '+92 300 0000000',
    inquiryType: 'distributor',
    message: 'We are interested in distributing your product portfolio in our region.',
    website: '',
    formToken: createFormToken(Date.now() - 5_000),
    ...overrides,
  };
}

function postRequest(body: unknown, headers: Record<string, string> = {}) {
  return new Request(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

describe('POST /api/inquiries', () => {
  beforeEach(() => {
    sendMock.mockReset();
    resetRateLimitStore();
    process.env.INQUIRY_FORM_SECRET = 'route-test-form-secret';
    process.env.RESEND_API_KEY = 're_test_key';
    process.env.INQUIRY_RECIPIENT_EMAIL = 'inquiries@example.test';
    process.env.INQUIRY_FROM_EMAIL = 'website@example.test';
    delete process.env.NEXT_PUBLIC_SITE_URL;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns 200 and sends email only after provider acceptance', async () => {
    sendMock.mockResolvedValue({ data: { id: 'email_123' }, error: null });
    const response = await POST(postRequest(await validBody()));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(body).toEqual({
      ok: true,
      message: 'Thank you. Your business inquiry has been received.',
    });
    expect(sendMock).toHaveBeenCalledTimes(1);
    const payload = sendMock.mock.calls[0][0];
    expect(payload.to).toEqual(['inquiries@example.test']);
    expect(payload.from).toBe('website@example.test');
    expect(payload.replyTo).toBe('ayesha.khan@example.com');
    expect(JSON.stringify(body)).not.toContain('email_123');
  });

  it('returns 400 VALIDATION_ERROR with field errors and sends no email', async () => {
    const response = await POST(postRequest(await validBody({ email: 'bad', message: 'short' })));
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.ok).toBe(false);
    expect(body.code).toBe('VALIDATION_ERROR');
    expect(body.fieldErrors.email).toBeTruthy();
    expect(body.fieldErrors.message).toBeTruthy();
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('rejects filled honeypot without sending email', async () => {
    const response = await POST(postRequest(await validBody({ website: 'https://spam.example' })));
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.code).toBe('SUBMISSION_REJECTED');
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('rejects missing, tampered, or too-new tokens', async () => {
    for (const token of ['', 'tampered.token', createFormToken()]) {
      const response = await POST(postRequest(await validBody({ formToken: token })));
      const body = await response.json();
      expect(response.status).toBe(400);
      expect(body.code).toBe('SUBMISSION_REJECTED');
    }
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('rejects cross-origin requests', async () => {
    const response = await POST(
      postRequest(await validBody(), { Origin: 'https://evil.example' }),
    );
    expect(response.status).toBe(400);
    expect((await response.json()).code).toBe('SUBMISSION_REJECTED');
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('returns 503 DELIVERY_FAILED when provider rejects or throws', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    sendMock.mockResolvedValueOnce({ data: null, error: { name: 'validation_error' } });
    const rejected = await POST(postRequest(await validBody()));
    expect(rejected.status).toBe(503);
    expect((await rejected.json()).code).toBe('DELIVERY_FAILED');
    expect(rejected.headers.get('cache-control')).toBe('no-store');

    sendMock.mockRejectedValueOnce(new Error('network down'));
    const thrown = await POST(postRequest(await validBody()));
    expect(thrown.status).toBe(503);
    expect((await thrown.json()).code).toBe('DELIVERY_FAILED');
  });

  it('returns 429 RATE_LIMITED after five attempts from one client', async () => {
    sendMock.mockResolvedValue({ data: { id: 'email_ok' }, error: null });
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const ok = await POST(postRequest(await validBody()));
      expect(ok.status).toBe(200);
    }
    const limited = await POST(postRequest(await validBody()));
    const body = await limited.json();
    expect(limited.status).toBe(429);
    expect(body.code).toBe('RATE_LIMITED');
    expect(Number(limited.headers.get('retry-after'))).toBeGreaterThan(0);
    expect(sendMock).toHaveBeenCalledTimes(5);
  });

  it('rejects malformed JSON and unknown fields without exposing internals', async () => {
    const malformed = await POST(postRequest('{not json'));
    expect(malformed.status).toBe(400);
    expect((await malformed.json()).code).toBe('SUBMISSION_REJECTED');

    const unknown = await POST(postRequest(await validBody({ admin: true })));
    expect(unknown.status).toBe(400);
    const body = await unknown.json();
    expect(body.code).toBe('VALIDATION_ERROR');
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('returns 405 for non-POST methods', async () => {
    const response = GET();
    expect(response.status).toBe(405);
    expect(response.headers.get('allow')).toBe('POST');
    expect((await response.json()).code).toBe('METHOD_NOT_ALLOWED');
  });
});
