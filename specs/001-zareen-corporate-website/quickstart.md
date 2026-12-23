# Quickstart Validation Guide: Zareen Pharmaceuticals Corporate Website

**Feature**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Date**: 2026-12-23

Use this guide after implementation to validate the site end-to-end. It covers setup, quality
gates, and the scenarios that prove the seven-page corporate website works. Detailed request and
response formats are in [contracts/inquiries-api.md](./contracts/inquiries-api.md); UI behavior
is in [contracts/ui-contract.md](./contracts/ui-contract.md); field rules are in
[data-model.md](./data-model.md).

## Prerequisites

- Node.js 22 or newer and npm 11 or newer.
- Repository dependencies installed with `npm install`.
- Approved Zareen Pharmaceuticals content (company copy, product catalog entries, contact email
  and WhatsApp number, authentic images/alt text) loaded into `content/` and `data/`.
- A Resend account with a verified sending domain (or a test API key) and a designated recipient
  mailbox for inquiry notifications.
- Vercel project configured for preview/production deployment (for deployment validation).

### Environment Variables

Create `.env.local` locally (git-ignored; never commit) with the names below. `.env.example`
contains names only and no secret values.

| Variable | Scope | Purpose |
|----------|-------|---------|
| `RESEND_API_KEY` | Server only | Resend API key for inquiry email delivery |
| `INQUIRY_RECIPIENT_EMAIL` | Server only | Designated Zareen Pharmaceuticals mailbox receiving inquiries |
| `INQUIRY_FROM_EMAIL` | Server only | Verified sender address on the configured sending domain |
| `INQUIRY_FORM_SECRET` | Server only | Long random secret for signing form timing tokens |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical site origin (e.g., `https://www.example.com` or local dev URL) |

Public contact details (email, WhatsApp number, phone/address when approved) are stored in
`content/site.ts`, not in secret environment variables.

## Setup and Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. If `NEXT_PUBLIC_SITE_URL` is set for local testing, use
`http://localhost:3000`.

## Automated Quality Gates

Run these commands before considering any page or feature complete:

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
```

Expected outcomes:

- Lint and typecheck pass with zero errors.
- Unit/component tests pass: catalog invariants, Zod schema rules, token/signature logic, form
  state rendering, mobile navigation keyboard behavior.
- Integration tests pass with mocked Resend: valid inquiry returns success only when delivery is
  accepted; validation errors, honeypot/timing rejection, rate limiting, and delivery failure
  return the contract responses without sending real email.
- Playwright + axe E2E tests pass across configured browser projects/viewports with zero
  critical/serious accessibility violations and no broken internal links.
- Production build completes successfully without type or lint failures.

## Manual Validation Scenarios

### 1. Corporate Pages, Navigation, and Responsive Behavior

1. Visit each route directly: `/`, `/about-us`, `/products`, `/our-services`,
   `/quality-compliance`, `/business-partnerships`, `/contact-us`.
2. **Expected**: Every page loads at its stable descriptive URL with consistent header, brand
   identity, desktop navigation, footer, and consistent palette/typography.
3. Follow header and footer links from each page. **Expected**: All seven primary pages are
   reachable; active page is indicated; no broken internal links; every page has at least one
   clear CTA leading to Contact Us/inquiry.
4. Resize/view at 360 px, 768 px, and 1280 px widths. **Expected**: No horizontal scrolling,
   clipped content, overlap, or unusable controls. Mobile menu opens/closes with touch, keyboard
   Enter/Space/Escape, shows visible focus, and closes after navigation.
5. On the Home page, confirm sections appear in order: header/nav, hero introduction, company
   overview, business activities, featured products, "Why Choose Zareen Pharmaceuticals?",
   business partnership, CTA, footer. Hero clearly states company name, importer/exporter role,
   Pakistan primary market, and primary CTA.
6. On About Us confirm background, vision, mission, and business philosophy; on Quality &
   Compliance confirm quality commitments, regulatory standards, and documentation information
   are present and verified; on Our Services confirm importing, exporting, sourcing, and
   distribution-related services; on Business Partnerships confirm content for distributors,
   wholesalers, manufacturers, and international suppliers.

### 2. Content Accuracy and Credibility Audit

1. Review Home, About Us, Quality & Compliance, Products, and Business Partnerships copy.
2. **Expected**:
   - Zero invented product registrations, manufacturing licenses, certifications, regulatory
     approvals, or company credentials.
   - Zero unsupported therapeutic, medical, or efficacy claims.
   - Every displayed product clearly labels whether it is offered for trade or manufactured by
     Zareen Pharmaceuticals; the company is not described as a manufacturer unless confirmed.
   - Any regulatory/manufacturing detail appears only when verified and business-approved; no
     placeholder or filler claims appear.
   - No broken or fabricated contact details; contact info matches approved business inputs.

### 3. Product Portfolio Browsing

1. Open `/products` and use category navigation/sections to browse products.
2. **Expected**: Products are grouped by relevant categories; each entry shows name, category,
   description, classification, authentic image when available, and verified details when
   present; no login is required; no layout breaks.
3. Open `/` and verify featured products are drawn from the published catalog and match Products
   classification/accuracy.
4. Validate edge behavior: product missing an image renders text fallback cleanly; category with
   no products does not show a broken section.
5. Data-expansion check: add a typed product to an existing category (or a valid new category)
   via `data/` during testing; **Expected**: it appears under the correct category/Products and,
   if `featured`, on Home without layout or navigation changes. Remove test data afterward.

### 4. Business Inquiry — Successful Submission

1. Open `/contact-us` and verify approved business contact details, clickable email link,
   clickable WhatsApp link, and readable text versions are visible.
2. Fill all required fields with valid test data: full name, company name, business email,
   inquiry type, message (≥20 chars); optionally add phone. Submit.
3. **Expected**: Submitting state disables duplicate sends; after provider acceptance, a clear
   success confirmation states the inquiry was received and what to expect next; the smoke-test
   recipient receives an email with all fields, correct Reply-To, and no other recipients.
4. Verify no inquiry details appear in browser console, public pages, or local storage; no
   secrets/API keys appear in the browser network bundle.

### 5. Business Inquiry — Validation Failure

1. Submit the form with required fields empty; then test invalid email, too-short message, and
   invalid phone characters.
2. **Expected**: Field-level error messages appear, associated with fields, focus moves to error
   summary/first invalid field, valid entered values are retained, no success message appears,
   and no email is delivered.

### 6. Business Inquiry — Delivery Failure

1. Run locally with an intentionally invalid `RESEND_API_KEY` (or use the test's mocked delivery
   failure) and submit a valid inquiry.
2. **Expected**: Response/status matches `503 DELIVERY_FAILED`; UI shows a clear error, never a
   success confirmation, and displays working email and WhatsApp alternatives.

### 7. Spam Protection and Rate Limiting

Using automated integration tests or an API client per the contract:

1. Submit with `website` honeypot filled. **Expected**: `SUBMISSION_REJECTED`; no email sent; no
   internal anti-spam details leaked.
2. Submit with invalid or expired `formToken`, or immediately (<3 seconds after page render).
   **Expected**: Rejected generically; no email sent; user sees retry guidance and contact options.
3. Submit more than 5 requests from one client within 10 minutes (warm instance). **Expected**:
   `429 RATE_LIMITED` with retry guidance; a normal legitimate submission afterward still works
   when under the limit.

### 8. Accessibility and Browser Compatibility

1. Run `@axe-core/playwright` across all seven pages/viewports. **Expected**: 0 critical or
   serious WCAG 2.1 AA violations.
2. Complete core journeys with keyboard only: skip link, mobile menu, navigation, product
   browsing, CTAs, email/WhatsApp links, full inquiry form submission/correction. **Expected**:
   visible focus, operable controls, correct focus order, announced status/error messages.
3. Verify color pairings per the plan/research contrast rules. **Expected**: readable text
   contrast on all backgrounds; no color-only indication of errors/state.
4. Run Playwright projects (Chromium, Firefox, WebKit) at desktop/mobile viewports and spot-check
   latest Chrome, Safari, Firefox, Edge. **Expected**: pages and user journeys function and match
   the design.

### 9. SEO, Metadata, and Performance

1. Inspect each page's source/metadata. **Expected**: unique descriptive page title, unique
   search-result summary/meta description, one clear primary heading, descriptive URL;
   `/sitemap.xml` and `/robots.txt` output list/allow the seven pages; canonical origin from
   `NEXT_PUBLIC_SITE_URL`.
2. Run Lighthouse or equivalent on mobile and desktop. **Expected**: readable primary content
   within 3 seconds on mobile 4G and 2 seconds on desktop broadband; image/font optimizations
   active; no layout shift from fonts; minimal client JavaScript.
3. Verify `next build` output shows public pages statically rendered and `/api/inquiries` as a
   server route.

### 10. Deployment Readiness (Vercel)

1. Configure Preview and Production env vars in Vercel (never committed). Confirm production
   build and `/api/inquiries` function.
2. Connect custom domain, verify HTTPS, and configure Resend domain DNS records (SPF/DKIM).
3. Smoke-test production: all seven pages load on custom domain; navigation/footer/contact links
   work; test inquiry delivered to designated mailbox; delivery-failure UI verified in preview.
4. Confirm no secrets/API keys exist in client bundles, repository, or logs; `.env*.local` is
   ignored; public repository contains only `.env.example` names.
5. Confirm approved content sign-off is complete: final company copy, contact details, product
   catalog, verified regulatory details (if any), and authentic images/alt text.

## Release Blocker Checklist

Do not mark the feature complete if any of these fail:

- Any pages missing from the seven-page structure, or broken navigation/links.
- Any display of unverified/invented pharmaceutical/regulatory/credential claims.
- Inquiry success shown without provider acceptance, or inquiry content publicly exposed.
- Form validation bypassable by direct API request; spam protection not enforced.
- Critical/serious accessibility violations or unusable keyboard/mobile navigation.
- Build, lint, typecheck, unit, integration, or E2E gates failing.
- Secret/API key exposed in client code or repository.
