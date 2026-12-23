'use client';

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import { ContactFallback } from '@/components/ContactFallback';
import { Button, Icon } from '@/components/ui';
import { contactContent } from '@/content/contact';
import { getInquiryIssueDetails, inquirySchema } from '@/lib/inquiry-schema';
import type { ContactInfo } from '@/types/content';
import {
  INQUIRY_FIELDS,
  INQUIRY_TYPE_OPTIONS,
  type InquiryErrorResponse,
  type InquiryField,
  type InquiryFieldErrors,
  type InquiryType,
} from '@/types/inquiry';

interface FormValues {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  inquiryType: InquiryType | '';
  message: string;
}

const EMPTY_VALUES: FormValues = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  inquiryType: '',
  message: '',
};

const FIELD_LABELS: Record<InquiryField, string> = {
  fullName: 'Full name',
  companyName: 'Company name',
  email: 'Business email',
  phone: 'Phone number',
  inquiryType: 'Inquiry type',
  message: 'Message',
};

type Feedback =
  | { kind: 'validation'; fieldErrors: InquiryFieldErrors }
  | { kind: 'error'; title?: string; message: string }
  | null;

const baseInputClasses =
  'block w-full rounded-lg border bg-white px-4 py-3 text-base text-ink placeholder:text-muted transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2';

function inputClass(hasError: boolean): string {
  return `${baseInputClasses} ${hasError ? 'border-navy ring-1 ring-navy' : 'border-muted'}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isSuccessResponse(value: unknown): value is { ok: true; message: string } {
  return isRecord(value) && value.ok === true && typeof value.message === 'string';
}

function parseErrorResponse(value: unknown): InquiryErrorResponse | null {
  if (!isRecord(value) || value.ok !== false) return null;
  if (typeof value.code !== 'string' || typeof value.message !== 'string') return null;
  const knownCodes: readonly string[] = [
    'VALIDATION_ERROR',
    'SUBMISSION_REJECTED',
    'RATE_LIMITED',
    'DELIVERY_FAILED',
    'METHOD_NOT_ALLOWED',
  ];
  if (!knownCodes.includes(value.code)) return null;

  const fieldErrors: InquiryFieldErrors = {};
  if (isRecord(value.fieldErrors)) {
    for (const field of INQUIRY_FIELDS) {
      const message = value.fieldErrors[field];
      if (typeof message === 'string') fieldErrors[field] = message;
    }
  }

  return {
    ok: false,
    code: value.code as InquiryErrorResponse['code'],
    message: value.message,
    ...(Object.keys(fieldErrors).length > 0 ? { fieldErrors } : {}),
  };
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-sm font-medium leading-6 text-navy">
      <span className="font-semibold">Error:</span> {message}
    </p>
  );
}

export function InquiryForm({
  formToken,
  contact,
}: {
  formToken: string | null;
  contact: ContactInfo;
}) {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [feedback, setFeedback] = useState<Feedback>(null);
  const websiteRef = useRef<HTMLInputElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const focusFeedbackRef = useRef(false);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  useEffect(() => {
    if (feedback && focusFeedbackRef.current) {
      focusFeedbackRef.current = false;
      feedbackRef.current?.focus();
    }
  }, [feedback]);

  const fieldErrors: InquiryFieldErrors = feedback?.kind === 'validation' ? feedback.fieldErrors : {};
  const hasFieldErrors = Object.keys(fieldErrors).length > 0;

  function setField<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setFeedback((current) => {
      if (current?.kind !== 'validation') return current;
      if (!(field in current.fieldErrors)) return current;
      const nextErrors = { ...current.fieldErrors };
      delete nextErrors[field as InquiryField];
      return Object.keys(nextErrors).length === 0
        ? null
        : { ...current, fieldErrors: nextErrors };
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'submitting') return;

    const parsed = inquirySchema.safeParse({
      ...values,
      phone: values.phone.trim() === '' ? undefined : values.phone,
      website: websiteRef.current?.value ?? '',
      formToken: formToken ?? '',
    });

    if (!parsed.success) {
      const { fieldErrors: clientErrors } = getInquiryIssueDetails(parsed.error);
      focusFeedbackRef.current = true;
      setFeedback({ kind: 'validation', fieldErrors: clientErrors });
      return;
    }

    setStatus('submitting');
    setFeedback(null);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
        credentials: 'same-origin',
      });

      let responseBody: unknown = null;
      try {
        responseBody = await response.json();
      } catch {
        responseBody = null;
      }

      if (response.ok && isSuccessResponse(responseBody)) {
        setValues(EMPTY_VALUES);
        setFeedback(null);
        setStatus('success');
        return;
      }

      const apiError = parseErrorResponse(responseBody);
      focusFeedbackRef.current = true;
      setStatus('idle');

      if (apiError?.code === 'VALIDATION_ERROR') {
        setFeedback({ kind: 'validation', fieldErrors: apiError.fieldErrors ?? {} });
      } else if (apiError?.code === 'DELIVERY_FAILED') {
        setFeedback({
          kind: 'error',
          title: contactContent.deliveryFailureTitle,
          message: apiError.message || contactContent.genericError,
        });
      } else {
        setFeedback({
          kind: 'error',
          message:
            apiError?.message ||
            (apiError?.code === 'SUBMISSION_REJECTED'
              ? contactContent.rejectedFallback
              : contactContent.genericError),
        });
      }
    } catch {
      focusFeedbackRef.current = true;
      setStatus('idle');
      setFeedback({ kind: 'error', message: contactContent.networkError });
    }
  }

  if (!formToken) {
    return (
      <div role="status" className="rounded-2xl border border-light bg-light p-6">
        <h3 className="text-lg font-semibold text-navy">{contactContent.unavailableTitle}</h3>
        <p className="mt-2 text-sm leading-7 text-ink">{contactContent.unavailableMessage}</p>
        <ContactFallback contact={contact} />
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-accent bg-white p-6 shadow-card outline-none sm:p-8"
      >
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-navy">
          <Icon name="check" />
        </span>
        <h3 className="mt-4 text-2xl font-semibold tracking-tight text-navy">
          {contactContent.successTitle}
        </h3>
        <p className="mt-3 text-base leading-8 text-ink">{contactContent.successNextSteps}</p>
        <ContactFallback contact={contact} lead="Other ways to reach us" />
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-label={contactContent.formTitle}
      aria-busy={status === 'submitting'}
      className="space-y-5"
    >
      {feedback ? (
        <div
          ref={feedbackRef}
          tabIndex={-1}
          role="alert"
          aria-atomic="true"
          className="rounded-xl border border-navy bg-light p-4 outline-none sm:p-5"
        >
          {feedback.kind === 'validation' && hasFieldErrors ? (
            <>
              <h3 className="text-sm font-semibold text-navy">{contactContent.validationSummaryTitle}</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6">
                {INQUIRY_FIELDS.filter((field) => fieldErrors[field]).map((field) => (
                  <li key={field}>
                    <a
                      href={`#inquiry-${field}`}
                      onClick={(event) => {
                        event.preventDefault();
                        document.getElementById(`inquiry-${field}`)?.focus();
                      }}
                      className="rounded-sm font-medium text-navy underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2"
                    >
                      {FIELD_LABELS[field]}: {fieldErrors[field]}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              {feedback.kind === 'error' && feedback.title ? (
                <h3 className="text-sm font-semibold text-navy">{feedback.title}</h3>
              ) : null}
              <p className="text-sm leading-7 text-ink">
                {feedback.kind === 'error'
                  ? feedback.message
                  : 'Please check the highlighted fields and try again.'}
              </p>
              {feedback.kind === 'error' ? (
                <ContactFallback contact={contact} lead="Contact us directly" />
              ) : null}
            </>
          )}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="inquiry-fullName" className="block text-sm font-semibold text-navy">
            Full name <span aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <input
            id="inquiry-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setField('fullName', event.target.value)}
            className={inputClass(Boolean(fieldErrors.fullName))}
            aria-invalid={fieldErrors.fullName ? true : undefined}
            aria-describedby={fieldErrors.fullName ? 'inquiry-fullName-error' : undefined}
          />
          <FieldError id="inquiry-fullName-error" message={fieldErrors.fullName} />
        </div>

        <div className="space-y-2">
          <label htmlFor="inquiry-companyName" className="block text-sm font-semibold text-navy">
            Company name <span aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <input
            id="inquiry-companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            required
            value={values.companyName}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setField('companyName', event.target.value)}
            className={inputClass(Boolean(fieldErrors.companyName))}
            aria-invalid={fieldErrors.companyName ? true : undefined}
            aria-describedby={fieldErrors.companyName ? 'inquiry-companyName-error' : undefined}
          />
          <FieldError id="inquiry-companyName-error" message={fieldErrors.companyName} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="inquiry-email" className="block text-sm font-semibold text-navy">
            Business email <span aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setField('email', event.target.value)}
            className={inputClass(Boolean(fieldErrors.email))}
            aria-invalid={fieldErrors.email ? true : undefined}
            aria-describedby={fieldErrors.email ? 'inquiry-email-error' : undefined}
          />
          <FieldError id="inquiry-email-error" message={fieldErrors.email} />
        </div>

        <div className="space-y-2">
          <label htmlFor="inquiry-phone" className="block text-sm font-semibold text-navy">
            Phone number <span className="font-normal text-ink">(optional)</span>
          </label>
          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={30}
            value={values.phone}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setField('phone', event.target.value)}
            className={inputClass(Boolean(fieldErrors.phone))}
            aria-invalid={fieldErrors.phone ? true : undefined}
            aria-describedby={fieldErrors.phone ? 'inquiry-phone-error' : 'inquiry-phone-hint'}
          />
          <p id="inquiry-phone-hint" className="text-xs leading-5 text-ink">
            Digits, spaces, +, -, and parentheses only.
          </p>
          <FieldError id="inquiry-phone-error" message={fieldErrors.phone} />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="inquiry-inquiryType" className="block text-sm font-semibold text-navy">
          Inquiry type <span aria-hidden="true">*</span>
          <span className="sr-only"> (required)</span>
        </label>
        <select
          id="inquiry-inquiryType"
          name="inquiryType"
          required
          value={values.inquiryType}
          onChange={(event: ChangeEvent<HTMLSelectElement>) =>
            setField('inquiryType', event.target.value as InquiryType | '')
          }
          className={inputClass(Boolean(fieldErrors.inquiryType))}
          aria-invalid={fieldErrors.inquiryType ? true : undefined}
          aria-describedby={fieldErrors.inquiryType ? 'inquiry-inquiryType-error' : undefined}
        >
          <option value="" disabled>
            Select inquiry type
          </option>
          {INQUIRY_TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <FieldError id="inquiry-inquiryType-error" message={fieldErrors.inquiryType} />
      </div>

      <div className="space-y-2">
        <label htmlFor="inquiry-message" className="block text-sm font-semibold text-navy">
          Message <span aria-hidden="true">*</span>
          <span className="sr-only"> (required)</span>
        </label>
        <textarea
          id="inquiry-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setField('message', event.target.value)}
          className={`${inputClass(Boolean(fieldErrors.message))} min-h-36 resize-y`}
          aria-invalid={fieldErrors.message ? true : undefined}
          aria-describedby={
            fieldErrors.message
              ? 'inquiry-message-hint inquiry-message-error'
              : 'inquiry-message-hint'
          }
        />
        <p id="inquiry-message-hint" className="text-xs leading-5 text-ink">
          Enter 20 to 2000 characters. Current length: {values.message.trim().length}.
        </p>
        <FieldError id="inquiry-message-error" message={fieldErrors.message} />
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="inquiry-website">Leave this field empty</label>
        <input
          ref={websiteRef}
          id="inquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>
      <input type="hidden" name="formToken" value={formToken} readOnly />

      <p className="rounded-xl border border-light bg-light p-4 text-xs leading-6 text-ink">
        {contactContent.privacyNote}
      </p>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-ink">{contactContent.requiredNote}</p>
        <Button
          type="submit"
          size="lg"
          disabled={status === 'submitting'}
          className="w-full shrink-0 sm:w-auto"
        >
          {status === 'submitting' ? contactContent.submittingLabel : contactContent.submitLabel}
        </Button>
      </div>
      <span role="status" className="sr-only">
        {status === 'submitting' ? contactContent.submittingLabel : ''}
      </span>
    </form>
  );
}
