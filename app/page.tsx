import type { Metadata } from 'next';
import { ProductCard } from '@/components/products';
import {
  ButtonLink,
  CallToActionBand,
  Container,
  FeatureCard,
  Icon,
  SectionHeading,
} from '@/components/ui';
import { homeContent } from '@/content/home';
import { productsContent } from '@/content/products';
import { siteConfig } from '@/content/site';
import { getCategories, getFeaturedProducts } from '@/lib/catalog';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: `${siteConfig.name} | ${siteConfig.role} in ${siteConfig.primaryMarket}`,
  description: siteConfig.description,
  path: '/',
  absoluteTitle: true,
});

export default function HomePage() {
  const { hero, overview, activities, featured, whyChoose, partnership, callToAction } =
    homeContent;
  const featuredProducts = getFeaturedProducts();
  const categoryNames = new Map(getCategories().map((category) => [category.id, category.name]));

  return (
    <>
      <section id="hero" aria-labelledby="hero-title" className="border-b border-light bg-light">
        <Container className="py-14 sm:py-18 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-accent bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-green" />
                {hero.eyebrow}
              </p>
              <h1
                id="hero-title"
                className="mt-5 text-4xl font-semibold tracking-tight text-navy sm:text-5xl lg:text-6xl"
              >
                {hero.title}
              </h1>
              <p className="mt-5 text-xl font-medium leading-8 text-ink sm:text-2xl sm:leading-9">
                {hero.subtitle}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-ink">{hero.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={hero.primaryCta.href} size="lg">
                  {hero.primaryCta.label}
                  <Icon name="arrow-right" className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href={hero.secondaryCta.href} variant="secondary" size="lg">
                  {hero.secondaryCta.label}
                </ButtonLink>
              </div>
            </div>

            <aside
              aria-label={hero.panelTitle}
              className="rounded-3xl border border-accent bg-white p-6 shadow-card sm:p-8"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-lg font-bold text-white"
                >
                  Z
                </span>
                <div>
                  <p className="text-base font-semibold text-navy">{hero.panelTitle}</p>
                  <p className="text-sm text-muted">{siteConfig.role}</p>
                </div>
              </div>
              <ul className="mt-6 space-y-4">
                {hero.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-sm leading-6 text-ink">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-navy">
                      <Icon name="check" className="h-3.5 w-3.5" />
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-light pt-5 text-sm leading-7 text-ink">
                {hero.panelNote}
              </p>
            </aside>
          </div>
        </Container>
      </section>

      <section id="overview" aria-labelledby="overview-title" className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <SectionHeading
                eyebrow={overview.eyebrow}
                title={overview.title}
                headingId="overview-title"
              />
              <div className="mt-5 space-y-4 text-base leading-8 text-ink">
                {overview.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-7">
                <ButtonLink href={overview.cta.href} variant="secondary">
                  {overview.cta.label}
                </ButtonLink>
              </div>
            </div>
            <div className="rounded-3xl bg-light p-6 sm:p-8">
              <dl className="space-y-5">
                {overview.facts.map((fact) => (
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

      <section id="activities" aria-labelledby="activities-title" className="bg-light py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={activities.eyebrow}
            title={activities.title}
            description={activities.description}
            headingId="activities-title"
          />
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {activities.items.map((item) => (
              <FeatureCard key={item.title} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <section id="featured-products" aria-labelledby="featured-products-title" className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={featured.eyebrow}
            title={featured.title}
            description={featured.description}
            headingId="featured-products-title"
          />
          {featuredProducts.length > 0 ? (
            <>
              <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    categoryName={categoryNames.get(product.categoryId) ?? ''}
                    labels={productsContent.classificationLabels}
                    detailsTitle={productsContent.detailsTitle}
                  />
                ))}
              </div>
              <div className="mt-8">
                <ButtonLink href={featured.cta.href} variant="secondary">
                  {featured.cta.label}
                </ButtonLink>
              </div>
            </>
          ) : (
            <div className="mt-9 flex flex-col justify-between gap-7 rounded-3xl border border-light bg-light p-7 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h3 className="text-2xl font-semibold tracking-tight text-navy">{featured.emptyTitle}</h3>
                <p className="mt-3 text-base leading-8 text-ink">{featured.emptyDescription}</p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <ButtonLink href={featured.cta.href}>{featured.cta.label}</ButtonLink>
                <ButtonLink href="/contact-us" variant="secondary">
                  Contact our team
                </ButtonLink>
              </div>
            </div>
          )}
        </Container>
      </section>

      <section id="why-choose" aria-labelledby="why-choose-title" className="bg-light py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={whyChoose.eyebrow}
            title={whyChoose.title}
            description={whyChoose.description}
            headingId="why-choose-title"
          />
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.items.map((item) => (
              <FeatureCard key={item.title} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <section id="partnership" aria-labelledby="partnership-title" className="bg-white py-16 sm:py-20">
        <Container>
          <div className="rounded-3xl border border-accent bg-accent p-7 sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_0.75fr]">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-navy">
                  <span aria-hidden="true" className="h-1.5 w-6 rounded-full bg-navy" />
                  {partnership.eyebrow}
                </p>
                <h2
                  id="partnership-title"
                  className="mt-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
                >
                  {partnership.title}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-8 text-ink">
                  {partnership.description}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <ButtonLink href={partnership.primaryCta.href} size="lg">
                  {partnership.primaryCta.label}
                </ButtonLink>
                <ButtonLink href={partnership.secondaryCta.href} variant="secondary" size="lg">
                  {partnership.secondaryCta.label}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CallToActionBand content={callToAction} headingId="home-cta-title" />
    </>
  );
}
