import type { Metadata } from 'next';
import {
  CallToActionBand,
  Container,
  FeatureCard,
  PageHero,
  SectionHeading,
} from '@/components/ui';
import { qualityContent } from '@/content/quality';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Quality & Compliance',
  description:
    'Understand Zareen Pharmaceuticals quality assurance commitments, approach to regulatory standards, and product documentation information.',
  path: '/quality-compliance',
});

export default function QualityCompliancePage() {
  const { intro, commitments, regulatory, documentation, callToAction } = qualityContent;

  return (
    <>
      <PageHero {...intro} />

      <section aria-labelledby="commitments-title" className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            title={commitments.title}
            description={commitments.description}
            headingId="commitments-title"
          />
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.items.map((item) => (
              <FeatureCard key={item.title} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="regulatory-title" className="bg-light py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <SectionHeading
              eyebrow="Regulatory approach"
              title={regulatory.title}
              headingId="regulatory-title"
            />
            <div className="space-y-4 text-base leading-8 text-ink">
              {regulatory.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="documentation-title" className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            title={documentation.title}
            description={documentation.description}
            headingId="documentation-title"
          />
          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            {documentation.items.map((item) => (
              <FeatureCard key={item.title} item={item} />
            ))}
          </div>
          <p className="mt-8 rounded-2xl border border-accent bg-accent p-5 text-sm leading-7 text-navy sm:p-6">
            {documentation.note}
          </p>
        </Container>
      </section>

      <CallToActionBand content={callToAction} headingId="quality-cta-title" />
    </>
  );
}
