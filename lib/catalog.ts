import { categories as defaultCategories } from '@/data/product-categories';
import { products as defaultProducts } from '@/data/products';
import type { Product, ProductCategory } from '@/types/content';

export interface PopulatedCategory extends ProductCategory {
  products: Product[];
}

function byDisplayOrder(a: { displayOrder: number; name: string }, b: { displayOrder: number; name: string }): number {
  return a.displayOrder - b.displayOrder || a.name.localeCompare(b.name);
}

export function getCategories(categories: ProductCategory[] = defaultCategories): ProductCategory[] {
  return [...categories].sort(byDisplayOrder);
}

export function getProducts(products: Product[] = defaultProducts): Product[] {
  return [...products].sort(byDisplayOrder);
}

export function getProductsByCategory(
  categoryId: string,
  products: Product[] = defaultProducts,
): Product[] {
  return getProducts(products.filter((product) => product.categoryId === categoryId));
}

export function getPopulatedCategories(
  categories: ProductCategory[] = defaultCategories,
  products: Product[] = defaultProducts,
): PopulatedCategory[] {
  return getCategories(categories)
    .map((category) => ({
      ...category,
      products: getProductsByCategory(category.id, products),
    }))
    .filter((category) => category.products.length > 0);
}

export function getCategoryById(
  id: string,
  categories: ProductCategory[] = defaultCategories,
  products: Product[] = defaultProducts,
): PopulatedCategory | undefined {
  return getPopulatedCategories(categories, products).find((category) => category.id === id);
}

export function getFeaturedProducts(
  products: Product[] = defaultProducts,
  categories: ProductCategory[] = defaultCategories,
): Product[] {
  const categoryOrder = new Map(getCategories(categories).map((category, index) => [category.id, index]));

  return [...products]
    .filter((product) => product.featured && categoryOrder.has(product.categoryId))
    .sort((a, b) => {
      const categoryDifference = categoryOrder.get(a.categoryId)! - categoryOrder.get(b.categoryId)!;
      return categoryDifference || byDisplayOrder(a, b);
    });
}

const KEBAB_CASE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PLAIN_TEXT = /^[^<>]*$/;

/** Returns human-readable invariant violations for business content review. */
export function validateCatalog(categories: ProductCategory[], products: Product[]): string[] {
  const issues: string[] = [];
  const categoryIds = new Set<string>();
  const categorySlugs = new Set<string>();
  const productIds = new Set<string>();
  const productSlugs = new Set<string>();

  for (const category of categories) {
    const label = `Category "${category.id || category.name}"`;
    if (!KEBAB_CASE.test(category.id)) issues.push(`${label}: id must be lowercase kebab-case`);
    if (!KEBAB_CASE.test(category.slug)) issues.push(`${label}: slug must be lowercase kebab-case`);
    if (categoryIds.has(category.id)) issues.push(`${label}: duplicate id`);
    if (categorySlugs.has(category.slug)) issues.push(`${label}: duplicate slug`);
    categoryIds.add(category.id);
    categorySlugs.add(category.slug);
    if (category.name.length < 2 || category.name.length > 80) {
      issues.push(`${label}: name must be 2-80 characters`);
    }
    if (!PLAIN_TEXT.test(category.name)) issues.push(`${label}: name must be plain text`);
    if (category.description !== undefined) {
      if (category.description.length > 300) issues.push(`${label}: description max 300 characters`);
      if (!PLAIN_TEXT.test(category.description)) issues.push(`${label}: description must be plain text`);
    }
    if (!Number.isInteger(category.displayOrder) || category.displayOrder < 0) {
      issues.push(`${label}: displayOrder must be an integer >= 0`);
    }
  }

  for (const product of products) {
    const label = `Product "${product.id || product.name}"`;
    if (!KEBAB_CASE.test(product.id)) issues.push(`${label}: id must be lowercase kebab-case`);
    if (!KEBAB_CASE.test(product.slug)) issues.push(`${label}: slug must be lowercase kebab-case`);
    if (productIds.has(product.id)) issues.push(`${label}: duplicate id`);
    if (productSlugs.has(product.slug)) issues.push(`${label}: duplicate slug`);
    productIds.add(product.id);
    productSlugs.add(product.slug);
    if (product.name.length < 2 || product.name.length > 120) {
      issues.push(`${label}: name must be 2-120 characters`);
    }
    if (!PLAIN_TEXT.test(product.name)) issues.push(`${label}: name must be plain text`);
    if (!categoryIds.has(product.categoryId)) {
      issues.push(`${label}: categoryId must reference an existing category`);
    }
    if (product.description.length < 20 || product.description.length > 2000) {
      issues.push(`${label}: description must be 20-2000 characters`);
    }
    if (!PLAIN_TEXT.test(product.description)) issues.push(`${label}: description must be plain text`);
    if (product.classification !== 'trade' && product.classification !== 'manufactured') {
      issues.push(`${label}: classification is required`);
    }
    if (product.image) {
      if (!product.image.src.startsWith('/images/') || product.image.src.includes('..')) {
        issues.push(`${label}: image.src must be a local path under /images/`);
      }
      if (!product.image.alt.trim()) issues.push(`${label}: image.alt is required`);
    }
    if (product.verifiedDetails) {
      for (const detail of product.verifiedDetails) {
        if (detail.label.length < 2 || detail.label.length > 60) {
          issues.push(`${label}: verified detail label must be 2-60 characters`);
        }
        if (detail.value.length < 2 || detail.value.length > 200) {
          issues.push(`${label}: verified detail value must be 2-200 characters`);
        }
        if (!PLAIN_TEXT.test(detail.label) || !PLAIN_TEXT.test(detail.value)) {
          issues.push(`${label}: verified details must be plain text`);
        }
      }
    }
    if (typeof product.featured !== 'boolean') issues.push(`${label}: featured must be a boolean`);
    if (!Number.isInteger(product.displayOrder) || product.displayOrder < 0) {
      issues.push(`${label}: displayOrder must be an integer >= 0`);
    }
  }

  return issues;
}
