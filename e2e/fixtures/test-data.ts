/**
 * Shared mock data used by the end-to-end test suite.
 */

export const PAGE_SIZE = 12;

export function createProduct(id: number) {
  return {
    id,
    title: `Product ${id}`,
    description: `Description for product ${id}`,
    category: 'smartphones',
    price: id * 10,
    stock: 100 - id,
    rating: 3 + (id % 3) * 0.5,
    thumbnail: `https://example.com/product-${id}.jpg`,
  };
}

export const allProducts = Array.from({ length: 20 }, (_, index) => createProduct(index + 1));

export const productDetail = {
  ...createProduct(1),
  brand: 'Test Brand',
  sku: 'TEST-001',
  rating: 4.5,
  discountPercentage: 10,
  tags: ['smartphone', 'test'],
  images: ['https://example.com/product-1.jpg', 'https://example.com/product-1-secondary.jpg'],
  warrantyInformation: '2 years',
  shippingInformation: 'Free shipping',
  availabilityStatus: 'In Stock',
  returnPolicy: '30 days',
};

const ORDER_STATUSES = ['processing', 'shipped', 'delivered'] as const;

/**
 * Creates a valid persisted order for order-history E2E scenarios.
 */
export function createOrder(index: number) {
  const product = {
    ...createProduct(index),
    title: `Order Product ${index}`,
  };

  const total = index * 10;

  return {
    id: `DMY-E2E-${String(index).padStart(2, '0')}`,
    createdAt: new Date(Date.UTC(2026, 0, index)).toISOString(),
    status: ORDER_STATUSES[(index - 1) % ORDER_STATUSES.length],
    items: [{ product, quantity: 1 }],
    address: {
      fullName: `Cliente E2E ${index}`,
      street: `Carrer de prova ${index}`,
      city: index % 2 === 0 ? 'Barcelona' : 'Mataró',
      postalCode: '08013',
      province: 'Barcelona',
      phone: '612847395',
    },
    subtotal: total,
    shipping: 0,
    total,
  };
}
