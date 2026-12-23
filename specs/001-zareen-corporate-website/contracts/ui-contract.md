# UI Contract: Zareen Pharmaceuticals Corporate Website

**Feature**: [spec.md](../spec.md) | **Plan**: [plan.md](../plan.md)

## Primary Routes and Navigation

| Label | Path | Purpose |
|-------|------|---------|
| Home | `/` | Hero introduction, company overview, business activities, featured products, why choose us, partnership CTA, final CTA |
| About Us | `/about-us` | Company background, vision, mission, business philosophy |
| Products | `/products` | Category-organized product portfolio with verified details and trade/manufactured classification |
| Our Services | `/our-services` | Importing, exporting, sourcing, and distribution-related services |
| Quality & Compliance | `/quality-compliance` | Verified quality assurance commitments, regulatory standards, and documentation information |
| Business Partnerships | `/business-partnerships` | Information for distributors, wholesalers, manufacturers, and international suppliers |
| Contact Us | `/contact-us` | Business contact details, email link, WhatsApp link, and business inquiry form |

Every primary page includes the shared header (brand, primary navigation, mobile menu control)
and footer (navigation links, approved contact email/WhatsApp). Every page includes at least one
CTA leading to `/contact-us` or the inquiry form. Links to all seven pages are reachable from any
page's header/footer. URLs are stable, descriptive, and lowercase.

## Shared Layout and Navigation Behavior

- Root layout provides a skip-to-content link as the first focusable element, a single `<main>`
  landmark, banner/header, navigation landmark, and footer content landmark.
- Header shows brand identity and desktop navigation at wider widths; below the desktop
  breakpoint, an accessible menu control toggles the mobile navigation.
- Mobile menu:
  - Control has an accessible name and `aria-expanded` state.
  - Menu can be opened/closed by touch, Enter/Space, and Escape.
  - Focus remains visible and moves logically within the menu; closing returns focus to the
    toggle control.
  - Menu closes after selecting a link and indicates the active page/section.
- Footer contains the same primary route links and direct email/WhatsApp contact options.
- Page content uses one clear primary heading per page and a logical heading hierarchy; sections
  use semantic landmarks/sections.
- All pages share the Inter font stack, approved palette tokens, consistent content width,
  spacing, header/footer components, button/card styles, and CTA patterns.

## Page Content Contracts

### Home (`/`)

Required visible sections in logical order:

1. Header and navigation
2. Hero section with company introduction and primary CTA
3. Company overview
4. Business activities
5. Featured pharmaceutical products (derived from catalog `featured` products)
6. "Why Choose Zareen Pharmaceuticals?" (only verifiable, approved strengths)
7. Business partnership section
8. Call-to-action section
9. Footer

The hero clearly communicates company name, pharmaceutical importer/exporter role, Pakistan
primary market, and a primary route to contact/inquiry. No unverified claims or invented metrics.

### About Us (`/about-us`)

Presents approved company background, vision, mission, and business philosophy. Company is not
described as a manufacturer unless confirmed.

### Products (`/products`)

- Groups products by `ProductCategory` in configured display order.
- Provides category navigation (in-page links) when multiple categories are present.
- Each product card displays: name, category, description, classification badge (`Offered for
  Trade` or `Manufactured by Zareen Pharmaceuticals`), authentic image when available, and
  verified details only when present.
- Uses plain text; no unsupported therapeutic/medical/efficacy claims.
- Categories with no products do not render broken sections.
- No login, account, or purchase flow; entries support future catalog expansion.

### Our Services (`/our-services`)

Presents importing, exporting, sourcing, and distribution-related services. Language remains
transparent about trading/import-export activities and avoids implying manufacturing status.

### Quality & Compliance (`/quality-compliance`)

Presents quality assurance commitments, regulatory standards, and documentation information only
from approved verified inputs. No invented certificates, approvals, licenses, or credentials.

### Business Partnerships (`/business-partnerships`)

Dedicated sections/messaging for distributors, wholesalers, manufacturers, and international
suppliers, with a clear route to the inquiry form/Contact Us.

### Contact Us (`/contact-us`)

- Displays approved business contact details, clickable `mailto:` email link, clickable WhatsApp
  link (`https://wa.me/<number>` with approved number), and legible text versions of those
  details.
- Contains the business inquiry form described below.
- If delivery fails, the error state repeats working email and WhatsApp alternatives.

## Business Inquiry Form Contract

### Fields and Labels

| Field | Visible label | Type / control | Required | Client behavior |
|-------|---------------|----------------|----------|-----------------|
| `fullName` | Full name | Text input | Yes | Native validation + schema error display |
| `companyName` | Company name | Text input | Yes | Native validation + schema error display |
| `email` | Business email | Email input | Yes | Format validation |
| `phone` | Phone number (optional) | Tel input | No | Character/length validation when present |
| `inquiryType` | Inquiry type | Select | Yes | Options: Distributor, Wholesaler, Manufacturer, International supplier, Other |
| `message` | Message | Multiline textarea | Yes | 20–2000 characters, character count/limit guidance |
| `website` | (hidden) | Honeypot field hidden from assistive tech/visitors | — | Must remain empty; never visible |
| `formToken` | (hidden) | Hidden signed token | — | Issued by Contact Us page |

- Required fields are marked with visible indicators and `required` semantics; optional fields
  are labeled optional.
- Every control has an associated label, accessible description/error linkage, and clear focus.
- Labels and error messages do not rely on color alone.

### Submission States

| State | Visitor-visible behavior |
|-------|--------------------------|
| Idle | Form ready; submit button enabled |
| Validating | Field-level errors appear for missing/invalid fields; entered values retained; focus moves to first invalid field or error summary |
| Submitting | Submit button disabled/busy with text indicating submission in progress; prevents accidental duplicate submission |
| Success | Clear confirmation message that inquiry was received and next steps; form reset or locked appropriately; announced via live region |
| Validation error (`400 VALIDATION_ERROR`) | Field-level inline errors + summary; no success message; no email sent |
| Rejected (`400 SUBMISSION_REJECTED` / `429 RATE_LIMITED`) | Clear, friendly error message with retry guidance; no field details exposed; email/WhatsApp alternatives available |
| Delivery failure (`503 DELIVERY_FAILED`) | Clear error explaining inquiry could not be sent; visible mailto/WhatsApp links; no success confirmation |

- Client-side validation enhances the experience but never replaces server-side validation.
- The form sends JSON to `POST /api/inquiries` per
  [inquiries-api.md](./inquiries-api.md).
- If JavaScript is unavailable or fails, contact email and WhatsApp links remain visible and usable
  on the Contact page and footer.

## Responsive and Accessibility Contract

- Validate at 360 px, 768 px, and 1280 px widths: no horizontal scroll, clipped content, overlap,
  or inaccessible controls.
- Touch targets are adequately sized; text remains readable without zooming at default size.
- Keyboard-only operation covers: skip link, header/mobile menu, navigation, product category
  links, CTAs, email/WhatsApp links, and complete inquiry form flow.
- Color pairings follow the accessible palette rules in `research.md` (notably `#64748B` only on
  `#FFFFFF` for normal text, `#263445` on `#F4F7FA`, `#23845B` only on `#FFFFFF` or large text).
- Focus indicators are visible and high contrast. Motion is limited to subtle transitions and
  respects reduced-motion preferences.
- Images use meaningful alt text when informative and empty alt when decorative; no fabricated
  product/facility imagery.
- Automated `@axe-core/playwright` checks on every primary page report zero critical/serious
  violations; manual keyboard and screen-reader spot checks confirm navigation/form usability.

## SEO and Metadata Contract

- Each primary page has:
  - unique descriptive title,
  - unique search-result summary/meta description,
  - one clear primary `<h1>`,
  - descriptive stable URL.
- `sitemap.ts` lists the seven primary pages; `robots.ts` allows public pages and points to the
  sitemap.
- Metadata base URL comes from `NEXT_PUBLIC_SITE_URL`; no page relies on client-side title
  injection.
