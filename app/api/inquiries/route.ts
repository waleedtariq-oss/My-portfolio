import { NextResponse } from 'next/server';
import { getInquiryIssueDetails, inquirySchema } from '@/lib/inquiry-schema';
import {
  checkRateLimit,
  getClientHash,
  isAllowedOrigin,
  sendInquiryEmail,
  verifyFormToken,
} from '@/lib/inquiry-server';
import type {
  InquiryErrorCode,
  InquiryErrorResponse,
  InquiryFieldErrors,
  InquiryResponse,
} from '@/types/inquiry';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const NO_STORE = { 'Cache-Control': 'no-store' } as const;

const MESSAGES = {
  success: 'Thank you. Your business inquiry has been received.',
  validation: 'Please check the highlighted fields and try again.',
  rejected:
    'We could not process this submission. Please refresh the page and try again, or contact us by email or WhatsApp.',
  rateLimited:
    'Too many submission attempts. Please wait a few minutes and try again, or contact us by email or WhatsApp.',
  deliveryFailed:
    'We could not send your inquiry right now. Please try again or reach us directly by email or WhatsApp.',
} as const;

function respond(
  body: InquiryResponse,
  status: number,
  headers: Record<string, string> = {},
): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: { ...NO_STORE, ...headers },
  });
}

function fail(
  status: number,
  code: InquiryErrorCode,
  message: string,
  fieldErrors?: InquiryFieldErrors,
  headers?: Record<string, string>,
): NextResponse {
  const body: InquiryErrorResponse = {
    ok: false,
    code,
    message,
    ...(fieldErrors ? { fieldErrors } : {}),
  };
  return respond(body, status, headers);
}

function rejected(): NextResponse {
  return fail(400, 'SUBMISSION_REJECTED', MESSAGES.rejected);
}

function methodNotAllowed(): NextResponse {
  return fail(405, 'METHOD_NOT_ALLOWED', 'Method not allowed.', undefined, { Allow: 'POST' });
}

export async function POST(request: Request): Promise<NextResponse> {
  const contentType = request.headers.get('content-type')?.toLowerCase() ?? '';
  if (!contentType.startsWith('application/json')) return rejected();

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return rejected();
  }

  const parsed = inquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    const { fieldErrors, hasNonFieldIssues, hasUnknownKeys } = getInquiryIssueDetails(parsed.error);
    if (hasNonFieldIssues) return rejected();
    if (hasUnknownKeys) {
      return fail(400, 'VALIDATION_ERROR', 'Please check the submitted form and try again.');
    }
    if (Object.keys(fieldErrors).length === 0) return rejected();
    return fail(400, 'VALIDATION_ERROR', MESSAGES.validation, fieldErrors);
  }

  const inquiry = parsed.data;
  if (
    inquiry.website !== '' ||
    !verifyFormToken(inquiry.formToken) ||
    !isAllowedOrigin(request)
  ) {
    return rejected();
  }

  const rateLimit = checkRateLimit(getClientHash(request));
  if (!rateLimit.allowed) {
    return fail(429, 'RATE_LIMITED', MESSAGES.rateLimited, undefined, {
      'Retry-After': String(rateLimit.retryAfterSeconds),
    });
  }

  const submittedAt = new Date().toISOString();
  const delivery = await sendInquiryEmail(inquiry);

  if (!delivery.delivered) {
    // Safe operational metadata only: no inquiry content, email, phone, or IP data.
    console.error('[inquiry] delivery outcome', {
      submittedAt,
      deliveryOutcome: 'failed',
    });
    return fail(503, 'DELIVERY_FAILED', MESSAGES.deliveryFailed);
  }

  return respond({ ok: true, message: MESSAGES.success }, 200);
}

export function GET(): NextResponse {
  return methodNotAllowed();
}

export function PUT(): NextResponse {
  return methodNotAllowed();
}

export function PATCH(): NextResponse {
  return methodNotAllowed();
}

export function DELETE(): NextResponse {
  return methodNotAllowed();
}

export function OPTIONS(): NextResponse {
  return methodNotAllowed();
}
