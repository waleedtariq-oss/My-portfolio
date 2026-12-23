# Research: Zareen Pharmaceuticals Corporate Website

**Feature**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Date**: 2026-12-23

All technical context unknowns have been resolved. No `NEEDS CLARIFICATION` markers remain.

## Scope Resolution

- **Decision**: Treat the seven primary pages as Home, About Us, Products, Our Services,
  Quality & Compliance, Business Partnerships, and Contact Us. The supplied description ended
  after the Home page outline; the remaining six pages come from the ratified constitution.
- **Rationale**: The constitution explicitly lists all seven pages and their required content,
  so no reasonable alternative exists.
- **Alternatives considered**: Asking for the missing page outlines (unnecessary; constitution
  already defines them) or inventing additional pages (out of scope).

## 1. Application Framework and Runtime

- **Decision**: Use Next.js 16.5.x with the App Router, React 19.3.x, TypeScript 7.1.x in strict
  mode, Node.js 22+ (local environment verified as v26.12.1), and npm 11.x. Use the Node.js
  runtime for the inquiry route handler.
- **Rationale**: This matches the business-selected stack, provides server rendering/static
  generation for SEO and speed, supports colocated server endpoints for secure form handling, and
  deploys natively on Vercel.
- **Alternatives considered**: Static HTML/CSS/JS (no server-side validation or secure email
  handling), Vite SPA (weaker initial SEO and no server runtime without adding a backend), and a
  separate backend API (unnecessary operational complexity for one form endpoint).

## 2. Styling, Typography, and Design Tokens

- **Decision**: Use Tailwind CSS 4.3.x with CSS-first `@theme` design tokens for the approved
  palette and spacing/typography scales. Load Inter through `next/font/google` with Arial and
  sans-serif fallbacks. Build reusable primitives (`Button`, `Container`, `SectionHeading`,
  `Badge`) and shared layout components instead of adding a component library.
- **Rationale**: Utility styling keeps visual decisions consistent and prevents cross-page drift;
  CSS tokens centralize brand colors; self-hosted Inter avoids layout shift and external font
  requests; small shared primitives avoid unnecessary dependencies.
- **Alternatives considered**: Plain CSS/CSS Modules (workable but more prone to inconsistent
  spacing/color usage), a large UI kit (overkill and risks default styling conflicting with the
  minimalist brand), and CDN Google Fonts (privacy/performance trade-offs).

## 3. Accessible Color Pairings

- **Decision**: Enforce the exact approved palette but restrict low-margin pairings for normal
  text: use `#64748B` only on `#FFFFFF`, use `#263445` on `#F4F7FA`, and use `#23845B` only on
  `#FFFFFF` or for large text. Verify contrast in review and automated accessibility checks.
- **Rationale**: Measured contrast ratios show `#64748B` on `#F4F7FA` is about 4.43:1 and
  `#23845B` on `#F4F7FA` is about 4.32:1, below the WCAG AA 4.5:1 threshold for normal text.
  `#64748B` on white (4.76:1), `#23845B` on white (4.64:1), and white on `#12345A` (12.62:1) pass.
- **Alternatives considered**: Changing the brand palette (not allowed without business change)
  or ignoring contrast (violates the accessibility target).

## 4. Content and Catalog Storage

- **Decision**: Store approved page copy and site/contact settings in typed modules under
  `content/`; store product categories and products in typed modules under `data/`; read them
  through small functions in `lib/catalog.ts` (`getCategories`, `getProducts`,
  `getFeaturedProducts`, `getCategoryById`). Run a unit test that validates catalog invariants
  (unique ids/slugs, valid category references, required classification, required fields).
- **Rationale**: No database or CMS is required for launch. Typed source modules are versioned,
  reviewable, fast to render, and easy to replace later with PostgreSQL or a CMS without
  redesigning pages. The accessor layer avoids spreading raw data access throughout components.
- **Alternatives considered**: PostgreSQL or another database now (violates the no-database
  initial scope), hard-coded product JSX inside page components (hard to audit or expand), and a
  CMS integration now (deferred until content management is actually required).

## 5. Page Rendering, Routes, and Catalog Browsing

- **Decision**: Use these stable routes: `/`, `/about-us`, `/products`, `/our-services`,
  `/quality-compliance`, `/business-partnerships`, `/contact-us`. Render all pages as Server
  Components with shared root layout metadata. Use in-page category navigation/sections on
  `/products` (no client-side filtering library and no separate product detail routes initially).
  Feature products on Home via `featured` flags in catalog data.
- **Rationale**: Matches the required page structure, keeps every page usable without client
  JavaScript, gives descriptive stable URLs for SEO, and avoids premature product-detail routing.
  Category sections and product cards display all required verified information from the data
  model; categories with no published products are not rendered or are handled cleanly.
- **Alternatives considered**: Client-side filtering with URL query state (not needed for an
  initial B2B portfolio and adds JavaScript complexity), separate `/products/[slug]` routes now
  (deferred until expanded catalog content justifies them), and dynamic database-driven routes
  (out of initial scope).

## 6. Inquiry Intake and Validation

- **Decision**: Implement `POST /api/inquiries` as a Next.js Route Handler with a shared Zod 4.6
  schema (`lib/inquiry/schema.ts`) used for client-side feedback and enforced authoritatively on
  the server. Return structured JSON success/error responses and use a small client component
  (`InquiryForm`) to manage idle, submitting, success, validation-error, and delivery-error states.
- **Rationale**: A single explicit HTTP contract is easy to test and document, works with a
  standard form submission flow, and satisfies the server-side validation requirement without a
  separate backend framework. Zod provides concise, declarative, type-safe validation with
  clear field-level messages.
- **Alternatives considered**: Next.js Server Actions (viable, but an explicit route handler
  gives a clearer testable contract and independent API validation), third-party form services
  (less control over privacy/branding), and a separate backend (unnecessary).

## 7. Secure Email Delivery

- **Decision**: Send inquiries through Resend (`resend` SDK 6.51.x) using server-only environment
  variables: `RESEND_API_KEY`, `INQUIRY_RECIPIENT_EMAIL`, `INQUIRY_FROM_EMAIL`. Use a verified
  sender domain; set the visitor's validated business email as `replyTo`; send a plain-text body
  plus an HTML-safe version with all user content escaped. Treat success as true only after the
  provider accepts the message.
- **Rationale**: Resend is simple to operate on Vercel, avoids SMTP credential/port issues, and
  supports secure server-side email notification with a small dependency. Server-only env vars
  keep credentials out of the browser bundle.
- **Alternatives considered**: Nodemailer with SMTP (more moving parts and provider
  configuration), SendGrid/Mailgun (similar capability, heavier accounts/SDKs), and `mailto:`
  links only (does not meet server-side validation/delivery requirements).

## 8. Spam Protection, Rate Limiting, and Inquiry Privacy

- **Decision**: Combine layered, low-friction protections:
  1. Honeypot field (`website`) that must remain empty.
  2. Signed timing token generated on the Contact page using HMAC-SHA256 with
     `INQUIRY_FORM_SECRET`; accept only submissions aged between 3 seconds and 24 hours.
  3. Strict schema validation with unknown keys rejected, length limits, and character checks.
  4. Same-origin check using the configured site URL.
  5. Best-effort in-memory per-IP-hash rate limit (5 submissions per 10 minutes per warm
     instance) as defense in depth.
  6. No persistence or logging of inquiry message content or personal data; only safe error
     metadata is logged.
- **Rationale**: Protects against common automated spam without adding a CAPTCHA vendor, tracking
  script, database, or significant visitor friction. Layering compensates for serverless
  in-memory rate limits not being globally shared.
- **Alternatives considered**: CAPTCHA/Turnstile (extra external dependency and user friction;
  reserve as a future option if abuse appears), Redis/Upstash durable rate limiting (adds
  infrastructure not needed for launch), and honeypot-only protection (too weak).

## 9. SEO, Performance, and Asset Strategy

- **Decision**: Use the Next.js Metadata API per page for unique titles and descriptions,
  `metadataBase` with `NEXT_PUBLIC_SITE_URL`, `app/sitemap.ts`, and `app/robots.ts`. Keep URLs
  stable and descriptive. Use `next/image` for local approved images under `public/images/`,
  `next/font` for Inter, Server Components by default, and client components only for the mobile
  menu and inquiry form. Do not add analytics scripts now; preserve stable URLs/config so future
  Google Analytics and Search Console integration requires no URL changes.
- **Rationale**: Meets SEO/performance requirements, minimizes hydration cost, prevents layout
  shift, and leaves a clean path for later analytics/search-console setup.
- **Alternatives considered**: Client-side metadata/document head manipulation (poor SEO),
  external font/image CDNs (performance/privacy trade-offs), and adding analytics now (not
  required and not configured yet).

## 10. Testing and Quality Gates

- **Decision**: Use Vitest 5.1 + React Testing Library + jsdom for unit/component tests, direct
  route-handler integration tests with mocked Resend for API behavior, and Playwright 1.66 with
  Chromium/Firefox/WebKit projects plus `@axe-core/playwright` 4.14 for end-to-end, responsive,
  keyboard, and accessibility checks. Run `npm run lint`, `npm run typecheck`, `npm run test`,
  `npm run test:e2e`, and `npm run build` as completion gates.
- **Rationale**: Covers the highest-risk behavior: validation/spam/delivery failure logic,
  accessible mobile navigation, responsive pages, internal links, metadata, and form states.
  Mocking email keeps tests deterministic and prevents accidental real emails.
- **Alternatives considered**: Jest (extra ESM/Next configuration), Cypress (heavier runtime),
  and manual QA only (insufficient for regression and accessibility verification).

## 11. Deployment, Configuration, and Future Scalability

- **Decision**: Deploy to Vercel with separate Preview and Production environment variables.
  Commit `.env.example` with variable names only and ignore `.env*.local` and secrets. Configure
  custom domain DNS, HTTPS (Vercel-managed), and Resend sender-domain DNS records. Keep Node
  runtime for the API route. Use the typed content/accessor boundaries so future PostgreSQL/CMS,
  distributor accounts, quotation workflows, or multilingual support can be added without
  restructuring pages.
- **Rationale**: Matches the selected stack, minimizes operational overhead, and keeps secrets
  out of source control while preserving a clear scaling path.
- **Alternatives considered**: Self-hosted VPS (unnecessary ops/security burden), static-only
  hosting (cannot run the validated inquiry endpoint), and adding a database now (explicitly out
  of initial scope).

## 12. Content Accuracy and Editorial Gating

- **Decision**: Make product classification (`trade` or `manufactured`) a required field, make
  verified regulatory/manufacturing details an optional `verifiedDetails` list entered only after
  business approval, and omit any unverified content rather than showing placeholders. Maintain
  an editorial review checklist before launch: approved company copy, approved contact details,
  approved product descriptions/images, and documented verification for any regulatory statement.
- **Rationale**: Directly enforces the non-negotiable credibility/accuracy principle and prevents
  a single fabricated claim from harming regulatory or business credibility.
- **Alternatives considered**: Free-form page copy without validation (too risky), placeholder
  regulatory content (prohibited), and inventing sample certifications (prohibited).
