import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';

import { ProductService, PRODUCTS_PAGE_SIZE } from './product.service';
import { Product, ProductDetail, ProductsResponse } from '../models/product';

const API = 'https://dummyjson.com/products';

// Shared product fixture used to verify that the resource receives real data.
const MOCK_PRODUCT: Product = {
  id: 1,
  title: 'Test product',
  description: 'Test description',
  category: 'beauty',
  price: 9.99,
  stock: 5,
  thumbnail: 'https://example.com/thumbnail.webp',
};

// Return a non-empty response so tests cannot pass using only the default value.
const createProductsResponse = (): ProductsResponse => ({
  products: [MOCK_PRODUCT],
  total: 1,
  skip: 0,
  limit: PRODUCTS_PAGE_SIZE,
});

describe('ProductService', () => {
  let service: ProductService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ProductService, provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(ProductService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Ensure every test leaves no pending HTTP requests.
    httpTesting.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load the available categories', async () => {
    const resource = TestBed.runInInjectionContext(() => service.categoriesResource());

    // Trigger the httpResource effect before inspecting the HTTP backend.
    TestBed.tick();

    const request = httpTesting.expectOne(`${API}/category-list`);

    expect(request.request.method).toBe('GET');

    request.flush(['beauty', 'fragrances', 'furniture']);

    // Wait for the asynchronous httpResource response processing to finish.
    await new Promise<void>((resolve) => setTimeout(resolve, 0));

    expect(resource.value()).toEqual(['beauty', 'fragrances', 'furniture']);
  });

  it('should load products without filters', async () => {
    const searchTerm = signal('');
    const selectedCategory = signal('');
    const skip = signal(0);

    const resource = TestBed.runInInjectionContext(() =>
      service.productsResource(searchTerm, selectedCategory, skip),
    );

    // Trigger the resource request using the initial filter values.
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) =>
        req.url === API &&
        req.params.get('limit') === String(PRODUCTS_PAGE_SIZE) &&
        req.params.get('skip') === '0',
    );

    expect(request.request.method).toBe('GET');

    const response = createProductsResponse();

    request.flush(response);

    // Wait for the asynchronous httpResource response processing to finish.
    await new Promise<void>((resolve) => setTimeout(resolve, 0));

    expect(resource.value()).toEqual(response);
  });

  it('should search products using the search endpoint', async () => {
    const searchTerm = signal('phone');
    const selectedCategory = signal('');
    const skip = signal(0);

    const resource = TestBed.runInInjectionContext(() =>
      service.productsResource(searchTerm, selectedCategory, skip),
    );

    // Trigger the resource request using the search query.
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) =>
        req.url === `${API}/search` &&
        req.params.get('q') === 'phone' &&
        req.params.get('limit') === String(PRODUCTS_PAGE_SIZE) &&
        req.params.get('skip') === '0',
    );

    expect(request.request.method).toBe('GET');

    const response = createProductsResponse();

    request.flush(response);

    // Wait for the asynchronous httpResource response processing to finish.
    await new Promise<void>((resolve) => setTimeout(resolve, 0));

    expect(resource.value()).toEqual(response);
  });

  it('should filter products by category', async () => {
    const searchTerm = signal('');
    const selectedCategory = signal('beauty');
    const skip = signal(0);

    const resource = TestBed.runInInjectionContext(() =>
      service.productsResource(searchTerm, selectedCategory, skip),
    );

    // Trigger the resource request using the selected category.
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) =>
        req.url === `${API}/category/beauty` &&
        req.params.get('limit') === String(PRODUCTS_PAGE_SIZE) &&
        req.params.get('skip') === '0',
    );

    expect(request.request.method).toBe('GET');

    const response = createProductsResponse();

    request.flush(response);

    // Wait for the asynchronous httpResource response processing to finish.
    await new Promise<void>((resolve) => setTimeout(resolve, 0));

    expect(resource.value()).toEqual(response);
  });

  it('should prioritize search over category filtering', async () => {
    const searchTerm = signal('phone');
    const selectedCategory = signal('beauty');
    const skip = signal(0);

    const resource = TestBed.runInInjectionContext(() =>
      service.productsResource(searchTerm, selectedCategory, skip),
    );

    // Search must take precedence even when a category is also selected.
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) => req.url === `${API}/search` && req.params.get('q') === 'phone',
    );

    expect(request.request.method).toBe('GET');

    const response = createProductsResponse();

    request.flush(response);

    // Wait for the asynchronous httpResource response processing to finish.
    await new Promise<void>((resolve) => setTimeout(resolve, 0));

    expect(resource.value()).toEqual(response);
  });

  it('should load a product by its ID', async () => {
    const productId = signal<string | null>('1');

    const resource = TestBed.runInInjectionContext(() => service.productResource(productId));

    // Trigger the resource request for the selected product ID.
    TestBed.tick();

    const request = httpTesting.expectOne(`${API}/1`);

    expect(request.request.method).toBe('GET');

    // Keep this fixture aligned with the actual ProductDetail interface.
    const product: ProductDetail = {
      ...MOCK_PRODUCT,
      brand: 'Test brand',
      sku: 'TEST-001',
      rating: 4.5,
      discountPercentage: 10,
      tags: ['beauty'],
      images: ['https://example.com/product.webp'],
      warrantyInformation: '1 week warranty',
      shippingInformation: 'Ships in 1 month',
      availabilityStatus: 'In Stock',
      returnPolicy: '30 days return policy',
    };

    request.flush(product);

    // Wait for the asynchronous httpResource response processing to finish.
    await new Promise<void>((resolve) => setTimeout(resolve, 0));

    expect(resource.value()).toEqual(product);
  });

  it('should not request a product when its ID is missing', () => {
    const productId = signal<string | null>(null);

    const resource = TestBed.runInInjectionContext(() => service.productResource(productId));

    // Process the resource effect; an empty ID must not create a request.
    TestBed.tick();

    httpTesting.expectNone((req) => req.url.startsWith(API));

    expect(resource.value()).toBeUndefined();
  });
});
