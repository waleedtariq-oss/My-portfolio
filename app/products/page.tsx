import type { Metadata } from 'next';
import {
  CategoryNav,
  ProductCategorySection,
} from '@/components/products';
import {
  ButtonLink,
  CallToActionBand,
  Container,
  PageHero,
} from '@/components/ui';
import { productsContent } from '@/content/products';
import { getPopulatedCategories } from '@/lib/catalog';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Products',
  description:
    'Explore the Zareen Pharmaceuticals product portfolio by category. Each entry is clearly classified as offered for trade or manufactured by Zareen Pharmaceuticals.',
  path: '/products',
});

export default function ProductsPage() {
  const categories = getPopulatedCategories();
  const { intro, categoryNavLabel, emptyTitle, emptyDescription, emptyCta, detailsTitle, classificationLabels, callToAction } =
    productsContent;

  return (
    <>
      <PageHero {...intro} />

      <section aria-label="Product portfolio" className="bg-white py-16 sm:py-20">
        <Container>
          {categories.length === 0 ? (
            <div className="rounded-3xl border border-light bg-light p-7 sm:p-10">
              <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                {emptyTitle}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-8 text-ink">{emptyDescription}</p>
              <div className="mt-6">
                <ButtonLink href={emptyCta.href}>{emptyCta.label}</ButtonLink>
              </div>
            </div>
          ) : (
            <>
              <CategoryNav categories={categories} label={categoryNavLabel} />
              <div className="mt-10 space-y-14">
                {categories.map((category) => (
                  <ProductCategorySection
                    key={category.id}
                    category={category}
                    labels={classificationLabels}
                    detailsTitle={detailsTitle}
                  />
                ))}
              </div>
            </>
          )}
        </Container>
      </section>

      <CallToActionBand content={callToAction} headingId="products-cta-title" />
    </>
  );
}
