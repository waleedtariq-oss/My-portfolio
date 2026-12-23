import Image from 'next/image';
import type { PopulatedCategory } from '@/lib/catalog';
import type { Product, ProductClassification } from '@/types/content';
import { Badge } from '@/components/ui';

interface ClassificationCopy {
  labels: Record<ProductClassification, string>;
  detailsTitle: string;
}

export function ProductCard({
  product,
  categoryName,
  labels,
  detailsTitle,
}: ClassificationCopy & { product: Product; categoryName: string }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-light bg-white shadow-card">
      {product.image ? (
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-light">
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : (
        <div aria-hidden="true" className="flex aspect-[4/3] w-full items-center justify-center bg-light">
          <div className="flex flex-col items-center gap-3 text-navy">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-accent bg-white text-xl font-semibold">
              Z
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">Zareen</span>
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={product.classification === 'manufactured' ? 'navy' : 'accent'}>
            {labels[product.classification]}
          </Badge>
          <span className="text-xs font-medium uppercase tracking-wide text-muted">{categoryName}</span>
        </div>
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-navy">{product.name}</h3>
        <p className="mt-2 text-sm leading-7 text-ink">{product.description}</p>

        {product.verifiedDetails && product.verifiedDetails.length > 0 ? (
          <div className="mt-5 border-t border-light pt-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-navy">
              {detailsTitle}
            </h4>
            <dl className="mt-3 space-y-2">
              {product.verifiedDetails.map((detail) => (
                <div
                  key={`${detail.label}-${detail.value}`}
                  className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-3 text-sm"
                >
                  <dt className="font-medium text-ink">{detail.label}</dt>
                  <dd className="break-words text-ink">{detail.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function CategoryNav({
  categories,
  label,
}: {
  categories: PopulatedCategory[];
  label: string;
}) {
  if (categories.length === 0) return null;

  return (
    <nav aria-label={label} className="rounded-2xl border border-light bg-light p-4 sm:p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy">{label}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {categories.map((category) => (
          <li key={category.id}>
            <a
              href={`#category-${category.id}`}
              className="inline-flex min-h-10 items-center rounded-full border border-accent bg-white px-4 py-2 text-sm font-medium text-navy transition-colors duration-200 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2"
            >
              {category.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function ProductCategorySection({
  category,
  labels,
  detailsTitle,
}: ClassificationCopy & { category: PopulatedCategory }) {
  if (category.products.length === 0) return null;

  return (
    <section
      id={`category-${category.id}`}
      aria-labelledby={`category-${category.id}-title`}
      className="scroll-mt-28"
    >
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-light pb-4">
        <div>
          <h2
            id={`category-${category.id}-title`}
            className="text-2xl font-semibold tracking-tight text-navy"
          >
            {category.name}
          </h2>
          {category.description ? (
            <p className="mt-2 max-w-3xl text-sm leading-7 text-ink">{category.description}</p>
          ) : null}
        </div>
        <Badge tone="outline">
          {category.products.length} {category.products.length === 1 ? 'product' : 'products'}
        </Badge>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {category.products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            categoryName={category.name}
            labels={labels}
            detailsTitle={detailsTitle}
          />
        ))}
      </div>
    </section>
  );
}
