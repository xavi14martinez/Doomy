import { getCategoryLabel } from './category-labels';

describe('getCategoryLabel', () => {
  it('should translate known category slugs into Spanish', () => {
    expect(getCategoryLabel('beauty')).toBe('Belleza');
    expect(getCategoryLabel('smartphones')).toBe('Teléfonos móviles');
    expect(getCategoryLabel('home-decoration')).toBe('Decoración del hogar');
  });

  it('should preserve unknown categories using a readable fallback', () => {
    expect(getCategoryLabel('new-category')).toBe('New Category');
  });

  it('should not modify the original category slug', () => {
    const slug = 'womens-bags';

    getCategoryLabel(slug);

    expect(slug).toBe('womens-bags');
  });
});
