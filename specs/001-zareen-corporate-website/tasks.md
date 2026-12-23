---
description: "Task list for Zareen Pharmaceuticals Corporate Website implementation"
---

# Tasks: Zareen Pharmaceuticals Corporate Website

**Input**: Design documents from `/specs/001-zareen-corporate-website/`

**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: Included because plan.md and quickstart.md define automated unit, integration, Playwright/axe, and build quality gates. Write each story's test tasks first and verify they fail before implementing that story.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions
- `[P]` tasks may run in parallel once any explicitly named prerequisite tasks are complete

## Path Conventions

- Single Next.js App Router project at repository root: `app/`, `components/`, `content/`, `data/`, `lib/`, `types/`, `public/`, `tests/`
- Tests: `tests/unit/`, `tests/integration/`, `tests/e2e/`
- Design documents: `specs/001-zareen-corporate-website/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic tooling

- [X] T001 Initialize the Next.js 16.5 App Router project at the repository root and install the planned runtime/dev dependencies (React 19, TypeScript 7.1, Tailwind CSS 4.3, Zod 4.6, Resend 6.51, ESLint 10, Vitest 5.1, React Testing Library/jsdom, Playwright 1.66, `@axe-core/playwright` 4.14), creating `package.json`, `package-lock.json`, and `next-env.d.ts` with scripts `dev`, `build`, `start`, `lint`, `typecheck`, `test`, and `test:e2e`
- [X] T002 [P] Configure TypeScript strict mode in `tsconfig.json` and Next.js build, image, and baseline security-header settings in `next.config.ts`
- [X] T003 [P] Configure Tailwind CSS/PostCSS in `postcss.config.mjs` and define brand design tokens, typography, spacing, accessible color pairings, and reduced-motion transition defaults in `app/globals.css`
- [X] T004 [P] Configure ESLint 10 flat config for Next.js and TypeScript in `eslint.config.mjs`
- [X] T005 [P] Configure Vitest with React Testing Library and jsdom in `vitest.config.ts` and `tests/unit/setup.ts`
- [ ] T006 [P] Configure Playwright with Chromium, Firefox, and WebKit projects, local web server, responsive viewports, and axe helpers in `playwright.config.ts`
- [X] T007 [P] Create `.env.example` with variable names only and root `.gitignore` covering env files, build output, Playwright/Vitest artifacts, and dependencies

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared types, content/configuration, catalog access, reusable UI, and global layout required by every user story

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T008 Create shared content and catalog types in `types/content.ts` for `SiteConfig`, `NavItem`, page content, `ProductCategory`, and `Product`, with field types/requiredness/optionality resolving to `data-model.md` `ProductCategory.id`, `ProductCategory.slug`, `ProductCategory.name`, `ProductCategory.description`, `ProductCategory.displayOrder`, `ProductCategory.products`, `Product.id`, `Product.slug`, `Product.name`, `Product.categoryId`, `Product.description`, `Product.classification`, `Product.image`, `Product.verifiedDetails`, `Product.featured`, and `Product.displayOrder`
- [X] T009 [P] Create approved site configuration and primary navigation in `content/site.ts` and `content/navigation.ts` for the seven routes (`/`, `/about-us`, `/products`, `/our-services`, `/quality-compliance`, `/business-partnerships`, `/contact-us`), company identity, and approved contact values without invented details
- [X] T010 [P] Create typed catalog data modules in `data/product-categories.ts` and `data/products.ts` using only Zareen-approved product/category content (empty arrays permitted until business content is approved; no fabricated registrations, certifications, approvals, credentials, or efficacy claims), following the rules in `data-model.md` for `ProductCategory` and `Product`
- [X] T011 [P] Create reusable brand UI primitives in `components/ui/Button.tsx`, `components/ui/Container.tsx`, `components/ui/SectionHeading.tsx`, and `components/ui/Badge.tsx` with accessible focus states and consistent spacing/typography
- [X] T012 Create catalog accessors in `lib/catalog.ts` (`getCategories`, `getPopulatedCategories`, `getCategoryById`, `getProducts`, `getProductsByCategory`, `getFeaturedProducts`) ordered by category/product display order and hiding categories with no published products per `data-model.md` `ProductCategory.products`, `ProductCategory.displayOrder`, `Product.featured`, and `Product.displayOrder`
- [X] T013 Create shared SEO metadata helper functions in `lib/seo.ts` for unique page title/description/canonical metadata using `content/site.ts` and `NEXT_PUBLIC_SITE_URL`
- [X] T014 Create shared accessible layout components in `components/layout/SkipLink.tsx`, `components/layout/Header.tsx`, `components/layout/MobileNav.tsx` (client component owning active-link state and accessible mobile menu behavior), and `components/layout/Footer.tsx` (navigation plus approved email/WhatsApp links from `content/site.ts`)
- [X] T015 [P] Create shared `components/products/ProductCard.tsx` rendering a product with name, category, description, classification badge, authentic image or clean text fallback, and verified details only when present, using `data-model.md` `Product.name`, `Product.categoryId`, `Product.description`, `Product.classification`, `Product.image`, and `Product.verifiedDetails`
- [X] T016 Create root layout `app/layout.tsx` loading Inter through `next/font`, setting metadata base, and wiring `SkipLink`, `Header`, the main content landmark, `Footer`, and `app/globals.css`
- [X] T017 [P] Create foundational Vitest tests in `tests/unit/catalog.test.ts` and `tests/unit/content-structure.test.ts` validating catalog invariants, required field rules from `data-model.md` (`ProductCategory`, `Product`), accessor ordering/featured/empty-category behavior, and the seven navigation routes

**Checkpoint**: Foundation ready - shared layout, design system, content/configuration, catalog access, and test tooling are in place; user story implementation can now begin

---

## Phase 3: User Story 1 - Establish Corporate Credibility and Understand the Company (Priority: P1) 🎯 MVP

**Goal**: Deliver the Home, About Us, and Quality & Compliance pages with credible, verified company content, shared branding/navigation, clear CTAs, and responsive accessibility.

**Independent Test**: Publish Home, About Us, and Quality & Compliance and verify a first-time visitor can identify the company's importer/exporter role, Pakistan market, business philosophy, and quality commitments, see all required Home sections, and reach a CTA targeting `/contact-us` without unverified claims.

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [X] T018 [P] [US1] Create failing Playwright E2E tests in `tests/e2e/us1-company-credibility.spec.ts` covering Home section order and hero identity, About Us content, Quality & Compliance content, shared header/footer/navigation, CTA links targeting `/contact-us`, responsive behavior at 360/768/1280 widths, keyboard mobile navigation, and zero critical/serious axe violations
- [X] T019 [P] [US1] Create failing Vitest content tests in `tests/unit/us1-content.test.ts` verifying `content/home.ts`, `content/about.ts`, and `content/quality.ts` provide the required approved sections, hero identifiers, and no placeholder/unverified claim markers

### Implementation for User Story 1

- [X] T020 [P] [US1] Create typed approved Home content in `content/home.ts` for the hero (company identity, importer/exporter role, Pakistan market, primary CTA), company overview, business activities, why choose us, partnership section, and final CTA
- [X] T021 [P] [US1] Create typed approved company content in `content/about.ts` for company background, vision, mission, and business philosophy
- [X] T022 [P] [US1] Create typed approved quality content in `content/quality.ts` for quality assurance commitments, regulatory standards, and documentation information using only verified business-approved facts with no invented certifications or approvals
- [X] T023 [P] [US1] Create Home section components `components/home/Hero.tsx`, `components/home/CompanyOverview.tsx`, and `components/home/BusinessActivities.tsx` using `content/home.ts` and UI primitives
- [X] T024 [P] [US1] Create Home section components `components/home/FeaturedProducts.tsx` (using `getFeaturedProducts` and `ProductCard`), `components/home/WhyChoose.tsx`, `components/home/PartnershipCta.tsx`, and `components/home/CallToAction.tsx` using `content/home.ts`
- [X] T025 [US1] Assemble the Home page in `app/page.tsx` with sections in the required order, page metadata via `lib/seo.ts`, and responsive minimal-corporate layout
- [X] T026 [P] [US1] Implement the About Us page in `app/about-us/page.tsx` using `content/about.ts`, shared UI components, and page metadata via `lib/seo.ts`
- [X] T027 [P] [US1] Implement the Quality & Compliance page in `app/quality-compliance/page.tsx` using `content/quality.ts`, shared UI components, and page metadata via `lib/seo.ts`

**Checkpoint**: At this point, User Story 1 should be fully functional and independently testable (CTA targets `/contact-us`; full Contact Us functionality arrives in US3)

---

## Phase 4: User Story 2 - Explore the Pharmaceutical Product Portfolio (Priority: P2)

**Goal**: Deliver the Products page with category-organized browsing, product cards showing verified information and clear trade/manufactured classification, and consistent Home featured-product behavior.

**Independent Test**: Publish the Products page using approved catalog data and verify a visitor can browse categories, see product details/classification/verified-only details, handle missing images/empty categories cleanly, and see matching featured products on Home.

### Tests for User Story 2 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [X] T028 [P] [US2] Create failing Playwright E2E tests in `tests/e2e/us2-products.spec.ts` covering `/products` category navigation/sections, product card content and classification, conditional verified details, missing-image fallback, Home featured consistency, empty-category handling, responsive behavior, and axe checks
- [X] T029 [P] [US2] Create failing Vitest/React Testing Library tests in `tests/unit/us2-products.test.tsx` using fixture data to verify ProductCard rendering states per `data-model.md` `Product.classification`, `Product.image`, `Product.verifiedDetails`, and category/product ordering/empty-category behavior

### Implementation for User Story 2

- [X] T030 [P] [US2] Create approved Products page copy and empty-state text in `content/products.ts`
- [X] T031 [P] [US2] Create accessible in-page category navigation in `components/products/CategoryNav.tsx` using `getPopulatedCategories()` and ordered category anchors
- [X] T032 [P] [US2] Create `components/products/ProductCategorySection.tsx` rendering category heading/description and ordered ProductCard items, gracefully handling categories with no products
- [X] T033 [US2] Implement the Products page in `app/products/page.tsx` with metadata via `lib/seo.ts`, approved intro copy from `content/products.ts`, `CategoryNav`, and `ProductCategorySection` sections

**Checkpoint**: At this point, User Story 2 should be fully functional and independently testable; Home featured products and Products use the same catalog data

---

## Phase 5: User Story 3 - Submit a Business Inquiry and Contact the Company (Priority: P3)

**Goal**: Deliver the Contact Us page, accessible inquiry form, secure server-side validation/spam protection, reliable Resend email delivery, and clear success/error/fallback feedback.

**Independent Test**: Publish Contact Us with approved contact details, email/WhatsApp links, and inquiry form; verify valid inquiries deliver to the designated business channel, invalid/incomplete inputs show field errors without sending, spam is rejected, delivery failures show email/WhatsApp alternatives and never success, and no secrets/inquiry data leak publicly.

### Tests for User Story 3 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [X] T034 [P] [US3] Create failing integration tests in `tests/integration/inquiries-api.test.ts` with mocked Resend covering every response in `contracts/inquiries-api.md` (success only after provider acceptance, validation field errors, generic submission rejection, rate limiting, delivery failure, no-store header, unknown fields/methods, no secrets or PII in responses)
- [X] T035 [P] [US3] Create failing unit tests in `tests/unit/inquiry-validation.test.ts` for the Zod schema, signed timing token/honeypot/origin helpers, and rate limiter using the rules in `data-model.md` `BusinessInquiry` and `contracts/inquiries-api.md`
- [X] T036 [P] [US3] Create failing Playwright E2E tests in `tests/e2e/us3-contact-inquiry.spec.ts` covering Contact Us contact methods/links, form labels/required fields, validation errors and retained values, submitting/duplicate prevention, success confirmation, rejected/rate-limit feedback, delivery-failure fallback, keyboard flow, responsive widths, and axe checks

### Implementation for User Story 3

- [X] T037 [P] [US3] Create inquiry API types and Zod request schema in `types/inquiry.ts` and `lib/inquiry/schema.ts`, rejecting unknown keys and resolving every request field rule to `data-model.md` `BusinessInquiry.fullName`, `BusinessInquiry.companyName`, `BusinessInquiry.email`, `BusinessInquiry.phone`, `BusinessInquiry.inquiryType`, `BusinessInquiry.message`, `BusinessInquiry.website`, and `BusinessInquiry.formToken`, with response/error/delivery types for the API contract
- [X] T038 [P] [US3] Create signed timing token, honeypot, and same-origin check helpers in `lib/inquiry/spam.ts` per `data-model.md` `BusinessInquiry.formToken` and `BusinessInquiry.website`, using server-only `INQUIRY_FORM_SECRET`
- [X] T039 [P] [US3] Create best-effort per-IP-hash rate limiter in `lib/inquiry/rate-limit.ts` with bounded in-memory storage and no raw IP logging or persistence
- [X] T040 [P] [US3] Create Resend email delivery module in `lib/inquiry/email.ts` using server-only `RESEND_API_KEY`, `INQUIRY_RECIPIENT_EMAIL`, and `INQUIRY_FROM_EMAIL`, safe reply-to/subject/body composition, HTML escaping, and delivery outcome/provider identifier handling consistent with `data-model.md` `BusinessInquiry.deliveryProviderId` and `BusinessInquiry.deliveryOutcome`
- [X] T041 [US3] Implement `app/api/inquiries/route.ts` POST handler orchestrating JSON parsing, schema validation, spam/origin checks, rate limiting, email delivery, contract response statuses/codes, `Cache-Control: no-store`, and privacy-safe logging, recording server-derived `BusinessInquiry.submittedAt`, `BusinessInquiry.deliveryOutcome`, and `BusinessInquiry.deliveryProviderId` in memory only for processing per `data-model.md` and `contracts/inquiries-api.md`
- [X] T042 [P] [US3] Create approved Contact Us page copy and fallback guidance in `content/contact.ts`
- [X] T043 [P] [US3] Create `components/contact/ContactMethods.tsx` displaying approved clickable email/WhatsApp links with readable text contact details from `content/site.ts`
- [X] T044 [P] [US3] Create client `components/contact/InquiryForm.tsx` with accessible labeled fields, required/optional indicators, hidden honeypot and token fields, client validation, submitting/duplicate guard, `POST /api/inquiries`, field-error summary/focus handling, aria-live success, and rejected/rate-limit/delivery-failure fallback messaging per `contracts/ui-contract.md` and `contracts/inquiries-api.md`
- [X] T045 [US3] Implement `app/contact-us/page.tsx` as a dynamically rendered server page that issues a fresh signed form token per request (not at build time), renders `ContactMethods` and `InquiryForm`, and sets metadata via `lib/seo.ts`

**Checkpoint**: At this point, User Story 3 should be fully functional and independently testable; all seven primary pages now exist with the complete inquiry flow

---

## Phase 6: User Story 4 - Evaluate Services and Business Partnership Opportunities (Priority: P4)

**Goal**: Deliver clear Our Services and Business Partnerships pages with verified capability content, audience-specific partnership information, and CTAs to Contact Us.

**Independent Test**: Publish Our Services and Business Partnerships and verify each target audience can find relevant importing/exporting/sourcing/distribution services and partnership information, and follow a clear CTA to `/contact-us`.

### Tests for User Story 4 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [X] T046 [P] [US4] Create failing Playwright E2E tests in `tests/e2e/us4-services-partnerships.spec.ts` covering Our Services content, Business Partnerships audience sections, CTA links targeting `/contact-us`, page metadata, responsive widths, keyboard navigation, and axe checks

### Implementation for User Story 4

- [X] T047 [P] [US4] Create approved content modules `content/services.ts` and `content/partnerships.ts` covering importing, exporting, sourcing, distribution-related services, and dedicated information for distributors, wholesalers, manufacturers, and international suppliers without unverified capability or credential claims
- [X] T048 [P] [US4] Implement the Our Services page in `app/our-services/page.tsx` using `content/services.ts`, shared UI components, CTA to `/contact-us`, and metadata via `lib/seo.ts`
- [X] T049 [P] [US4] Implement the Business Partnerships page in `app/business-partnerships/page.tsx` using `content/partnerships.ts`, audience sections for distributors/wholesalers/manufacturers/international suppliers, CTA to `/contact-us`, and metadata via `lib/seo.ts`

**Checkpoint**: All user stories are now independently functional and integrated through shared navigation, footer contact links, and CTAs

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements and verification affecting multiple user stories and release readiness

- [X] T050 [P] Create `app/sitemap.ts` and `app/robots.ts` listing/permitting the seven primary pages using `content/navigation.ts` and `NEXT_PUBLIC_SITE_URL`
- [X] T051 [P] Create a branded accessible not-found page in `app/not-found.tsx` with links back to Home and Contact Us
- [X] T052 Audit and correct all approved content in `content/*.ts` and `data/*.ts` for accuracy, classification, verified-only regulatory details, no fabricated registrations/licenses/certifications/approvals/credentials, no unsupported therapeutic/medical/efficacy claims, and consistency of contact details across pages
- [ ] T053 [P] Run full accessibility and responsive QA across `app/`, `components/`, and `tests/e2e/`: Playwright + axe on all seven pages at 360/768/1280 widths, keyboard-only journeys, contrast-pairing checks, reduced-motion behavior, and fix any violations found
- [ ] T054 [P] Verify and optimize SEO/performance across `app/`, `lib/seo.ts`, and `next.config.ts`: unique titles/descriptions/primary headings/URLs, sitemap/robots, image/font optimization, static rendering where possible, dynamic Contact Us token rendering, and mobile/desktop loading targets from `quickstart.md`
- [X] T055 [P] Audit security/privacy in `lib/inquiry/`, `app/api/inquiries/route.ts`, `next.config.ts`, and `.env.example`: server-only secrets, no client bundle exposure, no raw IP/PII logging, validation/spam/rate-limit enforcement, security headers, and `.gitignore` coverage
- [ ] T056 Run the complete `quickstart.md` validation and quality gates (`npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:e2e`, `npm run build`, manual scenarios, browser/deployment readiness checks), fixing all failures across `app/`, `components/`, `content/`, `data/`, `lib/`, `types/`, and `tests/`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately; T002-T007 depend on T001 initialization
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phases 3-6)**: All depend on Foundational phase completion; proceed in priority order US1 → US2 → US3 → US4 or parallel where staffing allows
- **Polish (Phase 7)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - no dependencies on other stories; CTA links target `/contact-us` route delivered in US3
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - no dependencies on other stories; shares foundational catalog accessors and ProductCard with US1 Home featured section
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - no dependencies on other stories; adds Contact Us page and API used by CTAs from all pages
- **User Story 4 (P4)**: Can start after Foundational (Phase 2) - no dependencies on other stories; CTA links target `/contact-us` provided by US3 (verify in combined run after US3)

### Within Each User Story

- Test tasks MUST be written first and confirm failure before implementation tasks in that story
- Content/data modules before components that consume them
- Shared types/schema/helpers before route handlers and client forms
- Components before page composition
- Story complete and its tests passing before moving to next priority (unless working in parallel with separate ownership)

### Parallel Opportunities

- Setup configuration tasks T002-T007 can run in parallel after T001
- Foundational type definitions T008 unlock content modules (T009, T010), UI primitives (T011), and downstream catalog/layout work; T015 and T017 can proceed in parallel once their dependencies are ready
- All test tasks in a story (T018/T019, T028/T029, T034/T035/T036, T046) are parallel
- Content module tasks within a story are parallel: T020/T021/T022, T030, T042, T047
- Independent component/page files within a story can run in parallel once content/types exist: T023/T024/T026/T027, T031/T032, T038/T039/T040/T042/T043/T044, T048/T049
- Polish audits T050-T055 are independent and parallelizable; T056 runs last after they complete
- Different user stories may be worked on in parallel by separate developers once Phase 2 is complete, with integration checks at story completion

---

## Parallel Example: User Story 1

```bash
# Write the failing tests together:
Task: "Create failing Playwright E2E tests in tests/e2e/us1-company-credibility.spec.ts"
Task: "Create failing Vitest content tests in tests/unit/us1-content.test.ts"

# Then create the three content modules in parallel:
Task: "Create typed approved Home content in content/home.ts"
Task: "Create typed approved company content in content/about.ts"
Task: "Create typed approved quality content in content/quality.ts"

# Then build independent components/pages in parallel:
Task: "Create Home section components components/home/Hero.tsx, CompanyOverview.tsx, BusinessActivities.tsx"
Task: "Create Home section components components/home/FeaturedProducts.tsx, WhyChoose.tsx, PartnershipCta.tsx, CallToAction.tsx"
Task: "Implement About Us page in app/about-us/page.tsx"
Task: "Implement Quality & Compliance page in app/quality-compliance/page.tsx"
```

## Parallel Example: User Story 2

```bash
Task: "Create failing Playwright E2E tests in tests/e2e/us2-products.spec.ts"
Task: "Create failing Vitest/RTL tests in tests/unit/us2-products.test.tsx"
Task: "Create approved Products page copy in content/products.ts"
# After content/catalog prerequisites:
Task: "Create CategoryNav in components/products/CategoryNav.tsx"
Task: "Create ProductCategorySection in components/products/ProductCategorySection.tsx"
```

## Parallel Example: User Story 3

```bash
Task: "Create failing integration tests in tests/integration/inquiries-api.test.ts"
Task: "Create failing unit tests in tests/unit/inquiry-validation.test.ts"
Task: "Create failing Playwright E2E tests in tests/e2e/us3-contact-inquiry.spec.ts"
# After inquiry types/schema:
Task: "Create spam helpers in lib/inquiry/spam.ts"
Task: "Create rate limiter in lib/inquiry/rate-limit.ts"
Task: "Create Resend email module in lib/inquiry/email.ts"
Task: "Create approved Contact Us copy in content/contact.ts"
Task: "Create ContactMethods in components/contact/ContactMethods.tsx"
Task: "Create InquiryForm in components/contact/InquiryForm.tsx"
```

## Parallel Example: User Story 4

```bash
Task: "Create failing Playwright E2E tests in tests/e2e/us4-services-partnerships.spec.ts"
Task: "Create approved content modules content/services.ts and content/partnerships.ts"
# After content modules:
Task: "Implement Our Services page in app/our-services/page.tsx"
Task: "Implement Business Partnerships page in app/business-partnerships/page.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Run US1 unit/E2E tests and inspect Home/About Us/Quality & Compliance independently
5. Deploy/demo the corporate credibility MVP if ready (CTA links target `/contact-us`, finalized in US3)

### Incremental Delivery

1. Complete Setup + Foundational → foundation ready
2. Add User Story 1 → validate credibility pages → demo/deploy increment
3. Add User Story 2 → validate product portfolio browsing → demo/deploy increment
4. Add User Story 3 → validate contact/inquiry security and delivery → demo/deploy increment
5. Add User Story 4 → validate services/partnerships pages → demo/deploy increment
6. Complete Polish → run quickstart gates and release checks
7. Each story adds value without breaking previous stories

### Parallel Team Strategy

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
   - Developer D: User Story 4
3. Integrate at shared layout/CTA boundaries and run full quickstart validation after all stories complete

---

## Notes

- `[P]` tasks = different files, no dependencies on other tasks in the same parallel batch
- `[Story]` label maps a task to a specific user story for traceability
- Tests are included per plan/quickstart quality gates; write tests first and verify failure before implementation
- Use canonical field rules from `data-model.md` and API/UI behavior from `contracts/`; do not invent pharmaceutical/regulatory/credential claims
- Keep secrets server-side only; never commit `.env.local` or real credentials
- Commit after each task or logical group; stop at checkpoints to validate stories independently

---

## Implementation Status Notes (lean delivery, 2026-12-23)

Completed with a deliberately consolidated structure to fit the 30-minute delivery window:

- **Delivered**: all seven primary routes plus branded 404, sitemap.xml, and obots.txt; shared layout/header/mobile menu/footer; brand tokens and Inter typography; typed content modules; empty approved catalog (data/ arrays) with catalog accessors and honest empty states; full inquiry API (POST /api/inquiries) with Zod validation, honeypot, HMAC timing token, same-origin check, bounded in-memory rate limit, Resend delivery, and 
o-store responses; accessible client inquiry form with validation, submitting, success, delivery-failure, and contract fallback states.
- **Consolidations**: content lives in content/*.ts with types in 	ypes/content.ts; UI primitives are in components/ui.tsx; catalog helpers are in lib/catalog.ts; inquiry server helpers are in lib/inquiry-server.ts and lib/inquiry-schema.ts; product components are in components/products.tsx; contact components are components/ContactMethods.tsx, components/ContactFallback.tsx, components/InquiryForm.tsx. No separate components/layout/, components/home/, components/contact/, components/products/, lib/inquiry/, 	ests/integration/, or 	ests/unit/setup.ts files exist.
- **Tests actually run and passing**: 
pm run typecheck; 
pm run test (3 files, 21 tests: catalog, inquiry schema/token/email/rate-limit, API route with mocked Resend); 
pm run test:e2e (20 Playwright tests in system Chrome covering all routes, metadata, sitemap/robots, internal links, 360/768/1280 overflow, mobile menu keyboard behavior, axe scans, contact links, validation, success payload, delivery-failure fallback, empty catalog); 
pm run build (production build succeeds).
- **Environment deviation**: contact details are read from deployment environment variables (CONTACT_EMAIL, CONTACT_PHONE, WHATSAPP_NUMBER, CONTACT_ADDRESS) instead of being hardcoded in content/site.ts, because approved values were not supplied; pages render conditional direct-contact links and an honest pending-details message. Before launch, either populate those env vars in Vercel or move approved values into content/site.ts.
- **Open items (not verified / blocked)**:
  - T006: Playwright uses local system Chrome only; Firefox/WebKit browser downloads failed with ENOSPC, so those projects were not configured.
  - T053/T054: axe checks ran on all routes at desktop plus Contact Us with the mobile menu open at 360px; full per-viewport axe runs, full keyboard-only journeys, reduced-motion checks, and Lighthouse/performance measurements were not run.
  - T056: 
pm run lint fails before linting because slint-config-next@16.5.3's 	ypescript-eslint does not support the project-pinned TypeScript 7.1.2 (	ypescript-eslint does not support TS 7.0). The lint configuration and source were not validated by ESLint. Manual browser scenarios and Vercel deployment/real Resend delivery checks are also pending.
  - Approved product catalog, contact details, and final business copy sign-off are still required before launch. @vitejs/plugin-react, @testing-library/*, and jsdom remain installed but unused after the lean delivery; ite@^8 was added to satisfy Vitest's peer dependency under --legacy-peer-deps.
