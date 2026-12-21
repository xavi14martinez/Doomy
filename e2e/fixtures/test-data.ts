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
  images: ['https://example.com/product-1.jpg'],
  warrantyInformation: '2 years',
  shippingInformation: 'Free shipping',
  availabilityStatus: 'In Stock',
  returnPolicy: '30 days',
};
