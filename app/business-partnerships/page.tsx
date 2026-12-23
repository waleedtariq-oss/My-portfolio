import type { Metadata } from 'next';
import {
  CallToActionBand,
  Container,
  FeatureCard,
  PageHero,
  SectionHeading,
} from '@/components/ui';
import { partnershipsContent } from '@/content/partnerships';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Business Partnerships',
  description:
    'Partnership information for distributors, wholesalers, manufacturers, and international suppliers interested in working with Zareen Pharmaceuticals in Pakistan.',
  path: '/business-partnerships',
});

export default function BusinessPartnershipsPage() {
  const { intro, audiences, process, note, callToAction } = partnershipsContent;

  return (
    <>
      <PageHero {...intro} />

      <section aria-labelledby="audiences-title" className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            title={audiences.title}
            description={audiences.description}
            headingId="audiences-title"
          />
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.items.map((item) => (
              <FeatureCard key={item.title} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="partnership-process-title" className="bg-light py-16 sm:py-20">
        <Container>
          <SectionHeading
            title={process.title}
            description={process.description}
            headingId="partnership-process-title"
          />
          <ol className="mt-9 grid gap-5 md:grid-cols-3">
            {process.steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-light bg-white p-6 shadow-card">
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ink">{step.description}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 rounded-2xl border border-accent bg-white p-5 text-sm leading-7 text-ink sm:p-6">
            {note}
          </p>
        </Container>
      </section>

      <CallToActionBand content={callToAction} headingId="partnerships-cta-title" />
    </>
  );
}
