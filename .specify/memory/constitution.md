<!--
Sync Impact Report
==================
Version change: template (unversioned) → 1.0.0
Modified principles: None (initial ratification; template placeholders replaced by Principles I–V)
Added sections: Core Principles I–V; Website Structure & Functional Scope;
  Development Workflow & Quality Gates; Governance
Removed sections: None
Deferred TODOs: None
-->

# Zareen Pharmaceuticals Constitution

Zareen Pharmaceuticals is a pharmaceutical importer and exporter serving pharmaceutical
distributors, wholesalers, manufacturers, and international suppliers, with a primary market in
Pakistan. This constitution governs the design, content, engineering, and quality of the Zareen
Pharmaceuticals corporate website so that it establishes the company as a credible, transparent,
and internationally competitive pharmaceutical trading partner.

## Core Principles

### I. Pharmaceutical Accuracy & Credibility (NON-NEGOTIABLE)

All pharmaceutical information on the website MUST be accurate, verifiable, and based on reliable
sources.

- The website MUST NOT invent product registrations, manufacturing licenses, certifications,
  regulatory approvals, or company credentials.
- Regulatory information MUST be displayed only when properly verified.
- Product descriptions MUST clearly distinguish products offered for trade from products
  manufactured by the company.
- The company MUST NOT be presented as a pharmaceutical manufacturer unless that business activity
  is confirmed.
- The website MUST NOT make unsupported therapeutic, medical, or efficacy claims.
- The website MUST maintain transparency regarding importing, exporting, sourcing, and trading
  activities.

Rationale: credibility is the foundation of business relationships in the pharmaceutical sector; a
single fabricated or unverified claim can cause regulatory, legal, and reputational harm.

### II. Premium & Minimalist Corporate Design

The website MUST present a premium, modern, and professional corporate appearance inspired by
established international pharmaceutical companies.

- Layouts MUST be clean and minimalist with appropriate whitespace.
- The color palette MUST be primarily dark blue and white with subtle green accents.
- Typography MUST be modern, readable, and consistent.
- Branding and visual identity MUST be consistent across all pages.
- Imagery MUST be authentic, high-quality pharmaceutical and corporate imagery.
- Excessive animations, decorative elements, and unnecessary visual complexity MUST be avoided.

Rationale: visual restraint and consistency reinforce trust and keep attention on essential
business information.

### III. Responsive, Accessible & User-Centered Experience

The website MUST be fully responsive across desktop, tablet, and mobile devices.

- Navigation MUST be intuitive, straightforward, and free of unnecessary steps.
- Visitors MUST understand the company's business within the first few seconds.
- Important business information MUST be easy to locate, and product information MUST be clear and
  organized into relevant categories.
- Calls to action MUST be relevant and strategically positioned.
- Forms MUST be simple and user-friendly.
- Accessibility and readability MUST be considered throughout development.
- Product listings MUST be easy to browse and MUST support future catalog expansion.

Rationale: target audiences evaluate credibility quickly; a clear, accessible experience converts
visitors into qualified business inquiries.

### IV. Functional Reliability, Inquiry Security & Privacy

All interactive elements on the website MUST function correctly.

- Visitors MUST be able to submit business inquiries through a contact form with appropriate
  validation and spam protection.
- Forms MUST provide clear feedback on submission success or failure.
- WhatsApp and email contact options MUST be accessible.
- Customer inquiries and submitted business information MUST be protected.
- Appropriate security practices MUST be implemented.
- API keys, passwords, and sensitive credentials MUST NOT be exposed in frontend code or public
  repositories.

Rationale: business inquiries are the primary conversion channel and contain confidential commercial
information; reliable, secure forms protect both visitors and the company.

### V. Maintainable Engineering, Performance & SEO

The website MUST use clean, maintainable, well-organized code that follows modern web development
best practices.

- Reusable components MUST be used wherever practical, within a logical and scalable folder
  structure.
- Unnecessary dependencies and excessive code complexity MUST be avoided.
- Compatibility with modern browsers MUST be ensured.
- Semantic HTML, meaningful headings, and structured content MUST be used.
- Pages MUST have descriptive titles, meta descriptions, and descriptive URLs.
- Images, scripts, and other assets MUST be optimized for loading performance, and mobile SEO best
  practices MUST be followed.
- The implementation MUST remain ready for future integration with Google Analytics and Google
  Search Console.

Rationale: a maintainable, fast, and discoverable website lowers the cost of catalog expansion and
delivers a reliable experience across browsers and devices.

## Website Structure & Functional Scope

**Required Pages.** The website MUST include the following pages:

1. **Home**: company introduction, business overview, featured products, and key strengths.
2. **About Us**: company background, vision, mission, and business philosophy.
3. **Products**: organized pharmaceutical product portfolio with relevant product information.
4. **Our Services**: pharmaceutical importing, exporting, sourcing, and distribution-related
   services.
5. **Quality & Compliance**: quality assurance commitments, regulatory standards, and documentation
   information, displayed only when verified under Principle I.
6. **Business Partnerships**: information for distributors, wholesalers, manufacturers, and
   international suppliers.
7. **Contact Us**: business contact information, inquiry form, email, and WhatsApp contact.

**Functional Requirements.** Product listings MUST be organized into relevant categories and MUST
support future catalog expansion. The website architecture MUST allow additional pages and features
to be introduced in the future without structural rework.

**Future Scalability.** The architecture MUST accommodate the following capabilities when required:
expanded product catalog, product inquiry and quotation system, distributor registration, supplier
inquiry portal, multilingual functionality, company brochures and downloadable catalogs, content
management system, and CRM integration. These capabilities MUST be introduced only when required
rather than unnecessarily complicating the initial development.

## Development Workflow & Quality Gates

**Development Workflow.** All work on this website MUST follow a structured, step-by-step process:

1. Understand the requirements before implementing features.
2. Plan significant changes before writing code.
3. Do not modify unrelated components unnecessarily.
4. Test functionality after implementing each major feature and fix errors before proceeding to the
   next major development stage.
5. Maintain consistency with the established architecture and design system.
6. Explain important technical decisions in understandable language.
7. Do not introduce additional features without a clear business or user-experience benefit.
8. Follow the specification-driven workflow and templates in `.specify/`.

**Quality Control Gate.** No page or feature is complete merely because its code has been written.
Before a page or feature is considered complete, verify:

- Visual consistency.
- Responsive behavior.
- Functional correctness.
- Content accuracy.
- Navigation and links.
- Form validation.
- Security considerations.
- Loading performance.
- Browser compatibility.

**Priority.** Quality, credibility, accuracy, and maintainability MUST take priority over
development speed. Every design, technical, and content decision MUST support the central objective
of establishing Zareen Pharmaceuticals as a professional, trustworthy, and internationally
competitive pharmaceutical import-export business through its digital presence.

## Governance

**Supremacy.** This constitution supersedes conflicting practices, templates, or instructions. When
a conflict exists, the constitution prevails.

**Amendments.** Amendments MUST be proposed in writing, reviewed for impact on existing pages and
features, and approved by the project owner or an authorized maintainer. Each approved amendment
MUST update this file, the version number, and the Last Amended date.

**Versioning.** This constitution uses semantic versioning. MAJOR versions indicate
backward-incompatible governance changes or principle removals or redefinitions. MINOR versions
indicate new principles or sections or materially expanded guidance. PATCH versions indicate
clarifications, wording, typo fixes, and non-semantic refinements.

**Compliance Review.** Every specification, plan, task list, code change, and content update MUST be
verified against this constitution before completion. Non-compliance MUST be corrected or explicitly
justified and approved. Use the templates and workflows in `.specify/` for runtime development
guidance and quality gates.

**Dates.** All governance dates MUST use ISO 8601 format (YYYY-MM-DD).

**Version**: 1.0.0 | **Ratified**: 2026-12-23 | **Last Amended**: 2026-12-23
