# Interface Contract: Business Inquiry API

**Feature**: [spec.md](../spec.md) | **Plan**: [plan.md](../plan.md) | **Data Model**: [data-model.md](../data-model.md)

## Endpoint

`POST /api/inquiries`

- **Runtime**: Node.js (Next.js Route Handler)
- **Request content type**: `application/json; charset=utf-8`
- **Response content type**: `application/json; charset=utf-8`
- **Caching**: Response MUST include `Cache-Control: no-store`
- **Authentication**: Public, same-origin website form only; no visitor accounts
- **Secrets**: Resend credentials and `INQUIRY_FORM_SECRET` remain server-side only and MUST NOT
  appear in request/response bodies or client bundles.

## Request Body

```json
{
  "fullName": "Ayesha Khan",
  "companyName": "Example Pharma Distributors",
  "email": "ayesha.khan@example.com",
  "phone": "+92 300 0000000",
  "inquiryType": "distributor",
  "message": "We are interested in distributing your product portfolio in our region.",
  "website": "",
  "formToken": "<signed-token>"
}
```

### Field Rules

| Field | Type | Required | Rules |
|-------|------|----------|-------|
| `fullName` | string | Yes | Trimmed, 2–100 characters |
| `companyName` | string | Yes | Trimmed, 2–120 characters |
| `email` | string | Yes | Valid email format, max 254 characters, no CR/LF |
| `phone` | string | No | Omitted or trimmed max 30 characters; digits/spaces/`+`/`-`/`(`/`)` only |
| `inquiryType` | string | Yes | One of `distributor`, `wholesaler`, `manufacturer`, `international-supplier`, `other` |
| `message` | string | Yes | Trimmed, 20–2000 characters, plain text |
| `website` | string | Yes | Honeypot; MUST be empty |
| `formToken` | string | Yes | HMAC-signed timestamp token issued on Contact Us render; valid signature and age 3 seconds–24 hours |

Unknown fields MUST be rejected. Strings are plain text only; HTML/Markdown are not rendered.

## Responses

### Success — `200 OK`

Returned ONLY after the email provider accepts the notification for delivery.

```json
{
  "ok": true,
  "message": "Thank you. Your business inquiry has been received."
}
```

The UI displays a clear confirmation that the inquiry was received and what to expect next. No
provider identifiers, internal error details, or submitted message content are returned.

### Validation Error — `400 Bad Request`

Returned when the payload shape or field values fail validation. No email is sent.

```json
{
  "ok": false,
  "code": "VALIDATION_ERROR",
  "message": "Please check the highlighted fields and try again.",
  "fieldErrors": {
    "email": "Enter a valid business email address.",
    "message": "Enter a message between 20 and 2000 characters."
  }
}
```

`fieldErrors` keys are limited to known form fields (`fullName`, `companyName`, `email`, `phone`,
`inquiryType`, `message`). Messages are user-friendly, concise, and do not echo submitted values
back as HTML.

### Submission Rejected — `400 Bad Request`

Returned for honeypot filled, invalid/expired form token, wrong origin, or malformed submission
that fails anti-spam checks. No email is sent and no field-level detail is exposed.

```json
{
  "ok": false,
  "code": "SUBMISSION_REJECTED",
  "message": "We could not process this submission. Please refresh the page and try again, or contact us by email or WhatsApp."
}
```

### Rate Limited — `429 Too Many Requests`

Returned when a client IP hash exceeds the best-effort server rate limit (5 submissions per 10
minutes per warm instance). Header `Retry-After` should be included when available.

```json
{
  "ok": false,
  "code": "RATE_LIMITED",
  "message": "Too many submission attempts. Please wait a few minutes and try again, or contact us by email or WhatsApp."
}
```

### Delivery Failure — `503 Service Unavailable`

Returned when validation passed but the email provider failed or rejected the notification. No
success confirmation is shown; the UI presents the email and WhatsApp alternatives.

```json
{
  "ok": false,
  "code": "DELIVERY_FAILED",
  "message": "We could not send your inquiry right now. Please try again or reach us directly by email or WhatsApp."
}
```

### Other Method/Content Errors

- Non-POST methods return `405 Method Not Allowed` (handled by the route method export).
- Invalid JSON or non-JSON payload returns `400` with `code: "VALIDATION_ERROR"` or
  `SUBMISSION_REJECTED` as appropriate; internal parser details are not exposed.

## Email Notification Behavior

- **To**: `INQUIRY_RECIPIENT_EMAIL` (designated Zareen Pharmaceuticals business contact)
- **From**: `INQUIRY_FROM_EMAIL` (verified sender on the configured domain)
- **Reply-To**: visitor's validated business `email`
- **Subject**: includes inquiry type and company name; CR/LF and control characters are stripped.
- **Body**: includes full name, company name, business email, phone (if provided), inquiry type,
  and message, labeled clearly; plain-text body required, HTML version (if any) must escape all
  visitor-supplied values.
- **Success definition**: provider accepts the message and returns an acceptance identifier.
- **Failure handling**: any missing configuration, provider error, timeout, or rejection maps to
  `503 DELIVERY_FAILED`; details are logged only as safe error metadata (no inquiry content).
- **No persistence**: inquiry content is not written to a database, file, or public log.

## Security and Anti-Spam Requirements

- Server-side schema validation MUST run regardless of client-side validation.
- Honeypot field `website` MUST be empty.
- `formToken` must validate with HMAC-SHA256 using `INQUIRY_FORM_SECRET`; timestamp age must be
  at least 3 seconds and no more than 24 hours.
- Origin/Host check verifies same-origin request against the configured site URL where available.
- Rate limiting uses a one-way hash of client IP with a bounded in-memory store; raw IP addresses
  are not logged or persisted.
- Input values are never used in email headers except validated `email` as `Reply-To` and
  sanitized text in the subject/body.
- Error responses MUST NOT reveal API keys, stack traces, provider responses, or anti-spam details.
- Automated tests MUST mock the email provider; no real emails are sent in test runs.
