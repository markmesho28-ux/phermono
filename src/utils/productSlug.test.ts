import { createProductSlug, getProductSlug } from './productSlug';
import type { Product } from '../types';

const product = (id: number, name: string): Product => ({
  id,
  name,
  brand: 'Test',
  category: 'Test',
  rating: 0,
  reviews: 0,
  image: '',
  description: '',
});

describe('product slug helpers', () => {
  it('creates clean URL-friendly slugs', () => {
    expect(createProductSlug('  Café & Glow!!!  ')).toBe('cafe-glow');
  });

  it('adds suffixes for duplicate product names', () => {
    const products = [product(1, 'Golden Rose'), product(2, 'Golden Rose')];
    expect(getProductSlug(products[0], products)).toBe('golden-rose');
    expect(getProductSlug(products[1], products)).toBe('golden-rose-2');
  });
});
