import type { Product } from '../types';

export function createProductSlug(name: string): string {
  return name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'product';
}

export function getProductSlug(product: Product, products: Product[] = []): string {
  const baseSlug = createProductSlug(product.name);
  const matchingProducts = products.filter((item) => createProductSlug(item.name) === baseSlug);
  if (matchingProducts.length < 2) return baseSlug;

  const duplicateIndex = matchingProducts.findIndex((item) => item.id === product.id);
  return duplicateIndex > 0 ? `${baseSlug}-${duplicateIndex + 1}` : baseSlug;
}

export function getProductShareUrl(product: Product, products: Product[] = []): string {
  const slug = getProductSlug(product, products);
  return `${window.location.origin}/?product=${encodeURIComponent(slug)}`;
}
