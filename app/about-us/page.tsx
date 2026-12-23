import type { Metadata } from 'next';
import {
  CallToActionBand,
  Container,
  FeatureCard,
  PageHero,
  SectionHeading,
} from '@/components/ui';
import { aboutContent } from '@/content/about';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'About Us',
  description:
    'Learn about Zareen Pharmaceuticals, a pharmaceutical importer and exporter with a primary market in Pakistan, including our vision, mission, and business philosophy.',
  path: '/about-us',
});

export default function AboutUsPage() {
  const { intro, background, facts, vision, mission, philosophy, callToAction } = aboutContent;

  return (
    <>
      <PageHero {...intro} />

      <section aria-labelledby="background-title" className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <SectionHeading title={background.title} headingId="background-title" />
              <div className="mt-5 space-y-4 text-base leading-8 text-ink">
                {background.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-light p-6 sm:p-8">
              <dl className="space-y-5">
                {facts.map((fact) => (
                  <div key={fact.label} className="border-l-2 border-navy pl-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-base font-semibold leading-7 text-navy">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <section aria-label="Vision and mission" className="bg-light py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-light bg-white p-7 shadow-card sm:p-9">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-navy">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </span>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-navy">{vision.title}</h2>
              <p className="mt-3 text-base leading-8 text-ink">{vision.text}</p>
            </article>
            <article className="rounded-3xl border border-light bg-white p-7 shadow-card sm:p-9">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-navy">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="m8 12 2.5 2.5L16 9" />
                </svg>
              </span>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-navy">{mission.title}</h2>
              <p className="mt-3 text-base leading-8 text-ink">{mission.text}</p>
            </article>
          </div>
        </Container>
      </section>

      <section aria-labelledby="philosophy-title" className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            title={philosophy.title}
            description={philosophy.description}
            headingId="philosophy-title"
          />
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {philosophy.items.map((item) => (
              <FeatureCard key={item.title} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <CallToActionBand content={callToAction} headingId="about-cta-title" />
    </>
  );
}
