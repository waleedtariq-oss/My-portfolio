import { z } from 'zod';
import {
  INQUIRY_FIELDS,
  INQUIRY_TYPES,
  type InquiryField,
  type InquiryFieldErrors,
} from '@/types/inquiry';

const trim = (value: string) => value.trim();

export const inquirySchema = z.strictObject({
  fullName: z
    .string({ error: 'Enter your full name.' })
    .transform(trim)
    .pipe(
      z
        .string()
        .min(2, 'Enter your full name (2-100 characters).')
        .max(100, 'Enter your full name (2-100 characters).'),
    ),
  companyName: z
    .string({ error: 'Enter your company name.' })
    .transform(trim)
    .pipe(
      z
        .string()
        .min(2, 'Enter your company name (2-120 characters).')
        .max(120, 'Enter your company name (2-120 characters).'),
    ),
  email: z
    .string({ error: 'Enter your business email address.' })
    .transform(trim)
    .pipe(
      z
        .string()
        .min(1, 'Enter your business email address.')
        .max(254, 'Email address must be 254 characters or fewer.')
        .regex(
          /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
          'Enter a valid business email address.',
        ),
    ),
  phone: z
    .string()
    .transform(trim)
    .pipe(
      z
        .string()
        .max(30, 'Phone number must be 30 characters or fewer.')
        .regex(
          /^[0-9+\-() ]*$/,
          'Use only digits, spaces, +, -, and parentheses in the phone number.',
        ),
    )
    .optional()
    .transform((value) => (value ? value : undefined)),
  inquiryType: z.enum(INQUIRY_TYPES, { error: 'Select an inquiry type.' }),
  message: z
    .string({ error: 'Enter your message.' })
    .transform(trim)
    .pipe(
      z
        .string()
        .min(20, 'Enter a message between 20 and 2000 characters.')
        .max(2000, 'Enter a message between 20 and 2000 characters.'),
    ),
  website: z
    .string({ error: 'Invalid submission.' })
    .max(1000, 'Invalid submission.'),
  formToken: z
    .string({ error: 'Invalid submission.' })
    .min(1, 'Invalid submission.')
    .max(512, 'Invalid submission.'),
});

export interface InquiryIssueDetails {
  fieldErrors: InquiryFieldErrors;
  hasNonFieldIssues: boolean;
  hasUnknownKeys: boolean;
}

export function getInquiryIssueDetails(error: z.ZodError): InquiryIssueDetails {
  const fieldErrors: InquiryFieldErrors = {};
  let hasNonFieldIssues = false;
  let hasUnknownKeys = false;

  for (const issue of error.issues) {
    if (issue.code === 'unrecognized_keys') {
      hasUnknownKeys = true;
      continue;
    }

    const key = issue.path[0];
    if (typeof key === 'string' && (INQUIRY_FIELDS as readonly string[]).includes(key)) {
      const field = key as InquiryField;
      if (!fieldErrors[field]) fieldErrors[field] = issue.message;
    } else {
      hasNonFieldIssues = true;
    }
  }

  return { fieldErrors, hasNonFieldIssues, hasUnknownKeys };
}
