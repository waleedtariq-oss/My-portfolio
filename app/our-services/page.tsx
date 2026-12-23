import type { Metadata } from 'next';
import {
  CallToActionBand,
  Container,
  FeatureCard,
  PageHero,
  SectionHeading,
} from '@/components/ui';
import { servicesContent } from '@/content/services';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Our Services',
  description:
    'Explore Zareen Pharmaceuticals services for pharmaceutical importing, exporting, product sourcing, and distribution-related coordination.',
  path: '/our-services',
});

export default function OurServicesPage() {
  const { intro, services, process, note, callToAction } = servicesContent;

  return (
    <>
      <PageHero {...intro} />

      <section aria-labelledby="services-title" className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            title={services.title}
            description={services.description}
            headingId="services-title"
          />
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.items.map((item) => (
              <FeatureCard key={item.title} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="process-title" className="bg-light py-16 sm:py-20">
        <Container>
          <SectionHeading
            title={process.title}
            description={process.description}
            headingId="process-title"
          />
          <ol className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

      <CallToActionBand content={callToAction} headingId="services-cta-title" />
    </>
  );
}
