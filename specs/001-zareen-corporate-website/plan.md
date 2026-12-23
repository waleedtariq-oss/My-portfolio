# Implementation Plan: Zareen Pharmaceuticals Corporate Website

**Branch**: `001-zareen-corporate-website` | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Summary

Build the seven-page Zareen Pharmaceuticals corporate website as a single Next.js (App Router)
application using React, TypeScript, and Tailwind CSS, deployed on Vercel. Public pages will be
server-rendered/static for SEO and speed, sharing a consistent header, footer, design tokens, and
reusable UI components.

Company copy and the pharmaceutical product catalog will live in typed local content/data modules
read through small accessor functions, with no database or CMS for the initial launch. This keeps
content versioned, reviewable, and easy to replace with a future CMS or PostgreSQL store. Product
entries will explicitly classify each item as offered for trade or manufactured by Zareen
Pharmaceuticals, and unverified regulatory or therapeutic claims will be omitted.

Business inquiries will be handled by one Next.js server endpoint (`POST /api/inquiries`) with
shared Zod validation, server-side enforcement, anti-spam protections, and secure email delivery
through Resend. The site will meet WCAG 2.1 AA accessibility targets, use stable descriptive URLs,
and include automated unit, integration, end-to-end, accessibility, performance, and build checks.

Detailed technical decisions are in [research.md](./research.md), entity definitions in
[data-model.md](./data-model.md), interface contracts in
[contracts/inquiries-api.md](./contracts/inquiries-api.md) and
[contracts/ui-contract.md](./contracts/ui-contract.md), and validation steps in
[quickstart.md](./quickstart.md).

## Technical Context

**Language/Version**: TypeScript 7.1.2 (strict mode), Node.js 22+ (local environment verified:
v26.12.1), npm 11.20.0. No separate backend language.

**Primary Dependencies**: Next.js 16.5.3 (App Router), React 19.3.1, Tailwind CSS 4.3.5
(`@tailwindcss/postcss`), Zod 4.6.7, Resend 6.51.2, and `next/font` for Inter. Development
dependencies include ESLint 10.17.0 with Next.js ESLint config, TypeScript 7.1.2, Vitest 5.1.2
with React Testing Library/jsdom, Playwright 1.66.1, and `@axe-core/playwright` 4.14.1. No UI
component library, state-management library, or database driver is planned.

**Storage**: No database for initial launch. Approved page copy, site configuration, product
categories, and products are stored in typed TypeScript modules under `content/` and `data/`,
accessed through `lib/catalog.ts`. Submitted inquiries are transient: validated in memory and
delivered by email to the designated Zareen Pharmaceuticals business contact; they are not
persisted by the website. Accessor boundaries allow future PostgreSQL/CMS integration.

**Testing**: Vitest + React Testing Library (unit and component behavior), route-handler
integration tests with mocked Resend delivery, Playwright with Chromium/Firefox/WebKit projects
and `@axe-core/playwright` (responsive navigation, page journeys, form states, accessibility,
browser compatibility), plus `tsc --noEmit`, ESLint, and `next build` quality gates. No real
emails are sent by automated tests.

**Target Platform**: Vercel with the Node.js runtime for the inquiry endpoint, custom domain, and
HTTPS. Supported browsers: latest two major versions of Chrome, Safari, Firefox, and Edge on
desktop and mobile. Responsive validation widths: 360 px mobile, 768 px tablet, 1280 px desktop.

**Project Type**: Single full-stack web application in one Next.js App Router repository. Public
pages are server components; one colocated server route handler owns inquiry processing.

**Performance Goals**: At least 90% of mobile page views on standard 4G display readable primary
content within 3 seconds; at least 90% of desktop broadband views within 2 seconds. Public pages
are statically rendered where possible, with minimal client-side JavaScript, optimized local
images (`next/image`), self-hosted Inter via `next/font`, and no horizontal overflow at any target
width.

**Constraints**: WCAG 2.1 AA accessibility target; exact brand palette (`#12345A`, `#23845B`,
`#FFFFFF`, `#F4F7FA`, `#263445`, `#64748B`, `#DCEAE4`) and Inter/Arial typography; accessible
color pairings enforced (`#64748B` only on `#FFFFFF` for normal text, `#263445` on `#F4F7FA`,
`#23845B` only on `#FFFFFF` or for large text); no secrets in client bundles or public
repositories; server-side validation mandatory; no visitor accounts, database, CMS, ordering, or
other deferred features; no unverified pharmaceutical or regulatory claims; approved content and
assets required before launch; Resend sender domain and custom domain DNS verified.

**Scale/Scope**: Seven primary pages (`/`, `/about-us`, `/products`, `/our-services`,
`/quality-compliance`, `/business-partnerships`, `/contact-us`), one server endpoint
(`POST /api/inquiries`), one typed local product catalog sized for a corporate B2B portfolio, and
low-to-moderate corporate traffic. Inquiry volume is handled by email notification without
website-side persistence.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Constitution requirement | Plan response | Status |
|------|--------------------------|---------------|--------|
| I. Pharmaceutical Accuracy & Credibility (NON-NEGOTIABLE) | Accurate, verifiable information; no invented registrations, licenses, certifications, approvals, credentials, or therapeutic claims; distinguish trade vs manufactured products | Typed catalog requires a classification for every product; optional verified-details fields only after business approval; unverified fields are omitted; content review/audit and unit tests enforce required fields; no placeholder regulatory or medical claims | PASS |
| II. Premium & Minimalist Corporate Design | Premium, modern, consistent identity; exact palette and typography; authentic imagery; restrained motion | Tailwind design tokens encode the approved palette and typography; shared layout/components enforce consistency; transitions limited to subtle state feedback; only approved authentic imagery/assets are used | PASS |
| III. Responsive, Accessible & User-Centered Experience | Fully responsive, intuitive navigation, clear business focus, accessible and readable | Mobile-first layouts at 360/768/1280 widths; accessible header/mobile navigation and skip link; semantic structure and logical headings; category-organized product browsing; relevant CTAs on every page | PASS |
| IV. Functional Reliability, Inquiry Security & Privacy | Working interactive elements; validated, spam-protected inquiry forms with clear feedback; accessible WhatsApp/email; protected inquiries; no exposed secrets | One server endpoint with Zod validation, honeypot + signed timing token, origin check, best-effort rate limiting, and server-only Resend credentials; clear success/error/fallback states; privacy-safe logging; automated tests | PASS |
| V. Maintainable Engineering, Performance & SEO | Maintainable reusable code; minimal dependencies; semantic HTML; descriptive titles/meta/URLs; optimized assets; future analytics readiness | Next.js App Router server components and small reusable components; minimal dependency set; Metadata API per page; `sitemap.ts` and `robots.ts`; stable descriptive URLs; `next/image`, `next/font`, static rendering; lint/typecheck/build/tests | PASS |
| Website Structure & Functional Scope | Seven required pages; future catalog/features without structural rework; deferred capabilities not built prematurely | All seven pages mapped to explicit routes; catalog and copy isolated behind typed data/accessors; contact route owns inquiry handling; no database or deferred features in initial scope | PASS |
| Development Workflow & Quality Gates | Step-by-step implementation, test after each major feature, fix errors before proceeding, verify visual/responsive/functional/content/navigation/security/performance/browser quality | Plan includes automated unit, integration, E2E, accessibility, and build gates plus quickstart manual/content/browser/performance checks; implementation proceeds page group by page group with checks before completion | PASS |
| Governance | Constitution supersedes; ISO dates; compliance verified before completion | Plan dated 2026-12-23; implementation and reviews must verify against constitution; spec/plan/contracts/quickstart form the review baseline | PASS |

**Post-design re-check (Phase 1)**: All gates remain PASS after defining the data model, API/UI
contracts, and quickstart validation guide. No violations or unjustified complexity were
identified.

## Project Structure

### Documentation (this feature)

```text
specs/001-zareen-corporate-website/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   ├── inquiries-api.md # Public inquiry endpoint contract
│   └── ui-contract.md   # Routes, components, and UI interaction contract
├── checklists/
│   └── requirements.md  # Specification quality checklist
└── tasks.md             # Phase 2 output (/speckit.tasks command - not created here)
```

### Source Code (repository root)

```text
app/
├── layout.tsx                     # Root layout: fonts, header, footer, skip link
├── page.tsx                       # Home (/)
├── about-us/page.tsx              # About Us
├── products/page.tsx              # Products
├── our-services/page.tsx          # Our Services
├── quality-compliance/page.tsx    # Quality & Compliance
├── business-partnerships/page.tsx # Business Partnerships
├── contact-us/page.tsx            # Contact Us
├── api/inquiries/route.ts         # POST /api/inquiries
├── globals.css                    # Tailwind import + design tokens
├── sitemap.ts                     # Public sitemap
├── robots.ts                      # Crawler rules
└── not-found.tsx                  # Friendly not-found page

components/
├── layout/
│   ├── Header.tsx
│   ├── MobileNav.tsx              # Client component: accessible navigation menu
│   ├── Footer.tsx
│   └── SkipLink.tsx
├── home/
│   └── ...                        # Home page section components
├── products/
│   ├── CategoryNav.tsx
│   ├── ProductCard.tsx
│   └── ProductCategorySection.tsx
├── contact/
│   ├── InquiryForm.tsx            # Client component: form state/feedback
│   └── ContactMethods.tsx
└── ui/
    ├── Button.tsx
    ├── Container.tsx
    ├── SectionHeading.tsx
    └── Badge.tsx

content/
├── site.ts                        # Company name, approved contact details, site config
├── navigation.ts                  # Primary nav labels/routes
├── home.ts
├── about.ts
├── services.ts
├── quality.ts
├── partnerships.ts
└── contact.ts

data/
├── product-categories.ts          # Typed product category records
└── products.ts                    # Typed product records

lib/
├── catalog.ts                     # Accessors for categories/products/featured items
├── inquiry/
│   ├── schema.ts                  # Shared Zod request schema
│   ├── spam.ts                    # Signed timing token + honeypot helpers
│   ├── rate-limit.ts              # Best-effort per-IP hash rate limiting
│   └── email.ts                   # Resend email composition/delivery
└── seo.ts                         # Metadata helpers

types/
├── content.ts                     # Product, category, page content types
└── inquiry.ts                     # API request/response types

public/
└── images/                        # Approved, optimized source imagery and icon assets

tests/
├── unit/                          # Vitest component, schema, token, data tests
├── integration/                   # Route-handler tests with mocked Resend
└── e2e/                           # Playwright + axe accessibility/responsive journeys
```

Root configuration files: `package.json`, `package-lock.json`, `tsconfig.json`,
`next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts`,
`playwright.config.ts`, `.env.example`, `.gitignore`.

**Structure Decision**: A single Next.js App Router project at the repository root is used. The
public-facing pages are server components rendered from typed content/data modules, while the
colocated route handler owns inquiry validation and email delivery. This avoids a separate
frontend/backend split and keeps the implementation small, maintainable, and ready for future
catalog/database expansion when needed.

## Complexity Tracking

Not applicable — the Constitution Check passes with no violations or unjustified complexity.
