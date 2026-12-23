import type { Metadata } from 'next';
import { ContactMethods } from '@/components/ContactMethods';
import { InquiryForm } from '@/components/InquiryForm';
import { Container, Icon, PageHero } from '@/components/ui';
import { contactContent } from '@/content/contact';
import { getContactInfo } from '@/lib/contact';
import { createFormToken } from '@/lib/inquiry-server';
import { createPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact Us',
  description:
    'Contact Zareen Pharmaceuticals about pharmaceutical importing, exporting, sourcing, distribution, or business partnerships. Send a business inquiry through our contact form.',
  path: '/contact-us',
});

export default function ContactUsPage() {
  const contact = getContactInfo();
  const formToken = createFormToken();
  const { intro, detailsTitle, formTitle, formDescription } = contactContent;

  return (
    <>
      <PageHero {...intro} />

      <section aria-label="Business inquiry and contact details" className="bg-white py-14 sm:py-18 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <aside aria-labelledby="contact-details-title">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-navy">
                  <Icon name="mail" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
                    Get in touch
                  </p>
                  <h2
                    id="contact-details-title"
                    className="text-2xl font-semibold tracking-tight text-navy"
                  >
                    {detailsTitle}
                  </h2>
                </div>
              </div>
              <div className="mt-6">
                <ContactMethods contact={contact} />
              </div>
            </aside>

            <div
              aria-labelledby="inquiry-form-title"
              role="region"
              className="rounded-3xl border border-light bg-white p-6 shadow-card sm:p-8"
            >
              <h2
                id="inquiry-form-title"
                className="text-2xl font-semibold tracking-tight text-navy"
              >
                {formTitle}
              </h2>
              <p className="mt-2 text-sm leading-7 text-ink">{formDescription}</p>
              <div className="mt-6">
                <InquiryForm formToken={formToken} contact={contact} />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
