import type { Metadata } from 'next';
import { ButtonLink, Container, Icon } from '@/components/ui';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Page Not Found',
  description: 'The page you requested could not be found on the Zareen Pharmaceuticals website.',
  path: '/404',
});

export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="bg-light py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-navy">
            <Icon name="search" className="h-6 w-6" />
          </span>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-navy">404</p>
          <h1
            id="not-found-title"
            className="mt-2 text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
          >
            We could not find that page
          </h1>
          <p className="mt-4 text-base leading-8 text-ink">
            The page may have moved or the address may be incorrect. Use the links below to continue
            browsing or contact our team.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/" size="lg">
              Return to home
            </ButtonLink>
            <ButtonLink href="/contact-us" variant="secondary" size="lg">
              Contact us
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
