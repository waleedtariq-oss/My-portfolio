import { describe, expect, it } from 'vitest';
import {
  getCategories,
  getFeaturedProducts,
  getPopulatedCategories,
  validateCatalog,
} from '@/lib/catalog';
import type { Product, ProductCategory } from '@/types/content';

const categories: ProductCategory[] = [
  { id: 'tablets', slug: 'tablets', name: 'Tablets', displayOrder: 2, products: [] },
  { id: 'capsules', slug: 'capsules', name: 'Capsules', displayOrder: 1, products: [] },
  { id: 'empty', slug: 'empty', name: 'Empty Category', displayOrder: 0, products: [] },
];

const products: Product[] = [
  {
    id: 'sample-trade',
    slug: 'sample-trade',
    name: 'Sample Trade Tablet',
    categoryId: 'tablets',
    description: 'Sample trade product description used only in automated tests.',
    classification: 'trade',
    featured: true,
    displayOrder: 2,
  },
  {
    id: 'sample-made',
    slug: 'sample-made',
    name: 'Sample Manufactured Capsule',
    categoryId: 'capsules',
    description: 'Sample manufactured product description used only in automated tests.',
    classification: 'manufactured',
    featured: true,
    displayOrder: 1,
  },
  {
    id: 'hidden-trade',
    slug: 'hidden-trade',
    name: 'Non Featured Capsule',
    categoryId: 'capsules',
    description: 'Another sample product description used only in automated tests.',
    classification: 'trade',
    featured: false,
    displayOrder: 1,
  },
];

describe('catalog', () => {
  it('ships with an empty approved catalog and no validation issues', () => {
    expect(getCategories()).toEqual([]);
    expect(getPopulatedCategories()).toEqual([]);
    expect(getFeaturedProducts()).toEqual([]);
    expect(validateCatalog([], [])).toEqual([]);
  });

  it('orders categories, excludes empty categories, and orders products', () => {
    const populated = getPopulatedCategories(categories, products);
    expect(populated.map((category) => category.id)).toEqual(['capsules', 'tablets']);
    expect(populated[0].products.map((product) => product.id)).toEqual([
      'hidden-trade',
      'sample-made',
    ]);
  });

  it('derives featured products in category then display order', () => {
    const featured = getFeaturedProducts(products, categories);
    expect(featured.map((product) => product.id)).toEqual(['sample-made', 'sample-trade']);
  });

  it('reports invariant violations without throwing', () => {
    const issues = validateCatalog(
      [categories[0], { ...categories[1], id: 'Bad Id', slug: 'tablets' }],
      [
        { ...products[0], categoryId: 'missing', classification: 'unknown' as 'trade' },
        { ...products[1], slug: 'sample-trade' },
      ],
    );
    expect(issues.some((issue) => issue.includes('lowercase kebab-case'))).toBe(true);
    expect(issues.some((issue) => issue.includes('duplicate slug'))).toBe(true);
    expect(issues.some((issue) => issue.includes('categoryId must reference'))).toBe(true);
    expect(issues.some((issue) => issue.includes('classification is required'))).toBe(true);
  });
});
