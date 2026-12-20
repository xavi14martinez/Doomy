/** Spanish labels for the category slugs returned by DummyJSON. */
const CATEGORY_LABELS: Record<string, string> = {
  beauty: 'Belleza',
  fragrances: 'Perfumes',
  furniture: 'Muebles',
  groceries: 'Alimentación',
  'home-decoration': 'Decoración del hogar',
  'kitchen-accessories': 'Accesorios de cocina',
  laptops: 'Portátiles',
  'mens-shirts': 'Camisas de hombre',
  'mens-shoes': 'Zapatos de hombre',
  'mens-watches': 'Relojes de hombre',
  'mobile-accessories': 'Accesorios para móviles',
  motorcycle: 'Motocicletas',
  'skin-care': 'Cuidado de la piel',
  smartphones: 'Teléfonos móviles',
  'sports-accessories': 'Accesorios deportivos',
  sunglasses: 'Gafas de sol',
  tablets: 'Tabletas',
  tops: 'Prendas superiores',
  vehicle: 'Vehículos',
  'womens-bags': 'Bolsos de mujer',
  'womens-dresses': 'Vestidos de mujer',
  'womens-jewellery': 'Joyería de mujer',
  'womens-shoes': 'Zapatos de mujer',
  'womens-watches': 'Relojes de mujer',
};

/**
 * Returns the Spanish display label for a category slug.
 * Unknown categories receive a readable fallback without changing their slug.
 */
export function getCategoryLabel(slug: string): string {
  const translatedLabel = CATEGORY_LABELS[slug];

  if (translatedLabel) {
    return translatedLabel;
  }

  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
