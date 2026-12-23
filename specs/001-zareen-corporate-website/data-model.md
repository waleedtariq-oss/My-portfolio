# Data Model: Zareen Pharmaceuticals Corporate Website

**Feature**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Date**: 2026-12-23

No database is required for the initial launch. The entities below describe the typed content and
product catalog stored in source modules (`content/`, `data/`) plus the transient business inquiry
payload processed by `POST /api/inquiries`. No technical/implementation identifiers are exposed
to visitors.

## Entity Overview

```text
ProductCategory 1 ──── * Product
                         │
                         └─ featured flag used by Home page

BusinessInquiry (transient; not persisted)
```

## ProductCategory

Represents a logical grouping of pharmaceutical products displayed on the Products page.

| Field | Type | Required | Validation / Notes |
|-------|------|----------|--------------------|
| `id` | string | Yes | Lowercase kebab-case identifier; unique across categories; used for data references |
| `slug` | string | Yes | Lowercase kebab-case; unique; descriptive (e.g., `cardiac-care`) |
| `name` | string | Yes | 2–80 characters; approved business copy |
| `description` | string | No | Max 300 characters; approved copy only; plain text |
| `displayOrder` | number | Yes | Integer ≥ 0; controls category ordering on Products page |
| `products` | Product[] | Derived | Relationship to products whose `categoryId` matches this category |

**Rules**:

- Categories with no published products MUST NOT render a broken section; they may be hidden from
  the category navigation until a product is added.
- Adding a category requires no layout or navigation changes; existing category presentation is
  reused.
- Category text MUST NOT include unverified claims, certifications, or therapeutic statements.

## Product

Represents an individual item in the Zareen Pharmaceuticals portfolio.

| Field | Type | Required | Validation / Notes |
|-------|------|----------|--------------------|
| `id` | string | Yes | Lowercase kebab-case; unique |
| `slug` | string | Yes | Lowercase kebab-case; unique; stable for future detail URLs |
| `name` | string | Yes | 2–120 characters; approved product name |
| `categoryId` | string | Yes | Must reference an existing `ProductCategory.id` |
| `description` | string | Yes | 20–2000 characters; based on reliable, approved information; plain text only |
| `classification` | `"trade"` \| `"manufactured"` | Yes | Required; distinguishes products offered for trade from products manufactured by the company |
| `image` | `{ src: string; alt: string }` \| absent | No | Authentic approved image only; `alt` required when present; local path under `public/images/` |
| `verifiedDetails` | `Array<{ label: string; value: string }>` | No | Only business-approved, verified product/regulatory information; each label 2–60 chars, value 2–200 chars; omitted entirely when not verified |
| `featured` | boolean | Yes (default false) | Featured products are eligible for Home page display |
| `displayOrder` | number | Yes | Integer ≥ 0; controls ordering within a category |

**Rules**:

- The website MUST NOT invent product registrations, manufacturing licenses, certifications,
  regulatory approvals, or company credentials. Those values MUST NOT appear unless supplied as
  verified, approved entries in `verifiedDetails`.
- Unsupported therapeutic, medical, or efficacy claims MUST NOT be represented in any field.
- Displayed classification MUST be clear wherever the product appears (Products and Home).
- The company MUST NOT be presented as a manufacturer unless `classification: "manufactured"` is
  confirmed by Zareen Pharmaceuticals.
- When `image` is absent, the product card renders a clean text-based fallback without broken
  imagery.
- No HTML or rich-text markup is accepted in product fields; content is plain text.

## BusinessInquiry

Represents a business inquiry submitted from the Contact Us page. It is transient: parsed,
validated, converted into an email notification, and not stored in a database.

### Submitted Fields

| Field | Type | Required | Validation / Notes |
|-------|------|----------|--------------------|
| `fullName` | string | Yes | Trimmed; 2–100 characters |
| `companyName` | string | Yes | Trimmed; 2–120 characters |
| `email` | string | Yes | Valid business email format; max 254 characters; no CR/LF characters |
| `phone` | string | No | Trimmed; max 30 characters; digits, spaces, `+`, `-`, `(`, `)` only; empty string treated as omitted |
| `inquiryType` | enum | Yes | One of `distributor`, `wholesaler`, `manufacturer`, `international-supplier`, `other` |
| `message` | string | Yes | Trimmed; 20–2000 characters; plain text |
| `website` | string | Yes (hidden) | Honeypot field; MUST be empty for legitimate submissions |
| `formToken` | string | Yes | Signed HMAC timing token issued when Contact Us renders; valid signature and age between 3 seconds and 24 hours |

### Server-Derived Attributes (not persisted)

| Attribute | Values | Notes |
|-----------|--------|-------|
| `submittedAt` | timestamp | Server receipt time (ISO 8601) used for validation/processing only; not stored |
| `deliveryOutcome` | `delivered` \| `failed` \| `rejected` | Determines API response and whether confirmation is shown |
| `deliveryProviderId` | string or absent | Email provider acceptance identifier; never returned to the visitor |

### State Transitions

```text
Received
  ├─ invalid schema / missing field ──────────────► Rejected (VALIDATION_ERROR, field errors)
  ├─ honeypot filled / bad token / wrong origin ──► Rejected (SUBMISSION_REJECTED, generic)
  ├─ rate limit exceeded ─────────────────────────► Rejected (RATE_LIMITED)
  └─ valid ───────────────────────────────────────► Sending
                                                      ├─ provider accepts ──► Delivered (success)
                                                      └─ provider fails ────► Failed (DELIVERY_FAILED)
```

**Rules**:

- A success response is returned ONLY after email delivery is accepted by the provider.
- Field-level validation errors are returned to the visitor without sending email.
- Spam and invalid-token submissions receive a generic error response that does not reveal
  anti-spam internals.
- Inquiry content, email addresses, phone numbers, and message bodies MUST NOT be logged or made
  publicly accessible. They are used only to compose and deliver the business notification.
- Duplicate rapid submissions are limited by client-side submitting state and the server's
  best-effort per-IP-hash rate limit; no inquiry data is stored for deduplication in the initial
  release.

## Supporting Content Configuration

Typed modules under `content/` provide page copy and shared configuration:

- **Site configuration**: company name, primary market, contact email, WhatsApp number/link
  target, and (when approved) phone/address details. Values MUST be approved business-provided
  data; no invented contact details or credentials.
- **Navigation**: labels and routes for the seven primary pages, shared by header and footer.
- **Page content**: approved Home, About Us, Our Services, Quality & Compliance, Business
  Partnerships, and Contact Us copy. Any regulatory, quality, or capability statement MUST be
  confirmed and verifiable.
- **Home featured products**: derived from `Product.featured === true`; never separately hard-coded
  so Home and Products cannot drift out of sync.

## Deferred Entities (Not in Initial Scope)

The initial design intentionally does not define persistent entities for distributor accounts,
quotation requests, supplier portal accounts, downloadable catalog access, CMS content revisions,
or CRM records. Future requirements may introduce them when a database and authentication are
justified; current page/catalog accessors provide the seam for adding them without redesigning the
public site.
