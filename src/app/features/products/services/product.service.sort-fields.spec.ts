import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';

import { ProductService, ProductSortOption, PRODUCTS_PAGE_SIZE } from './product.service';

const API = 'https://dummyjson.com/products';

describe('ProductService sorting by rating and stock', () => {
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

  /**
   * Creates a product resource with the selected sorting option.
   */
  function createSortedResource(sortOption: ProductSortOption) {
    const searchTerm = signal('');
    const selectedCategory = signal('');
    const skip = signal(0);
    const sorting = signal(sortOption);

    return TestBed.runInInjectionContext(() =>
      service.productsResource(searchTerm, selectedCategory, skip, sorting),
    );
  }

  /**
   * Checks that the API receives the expected sorting parameters.
   */
  function expectSortingRequest(sortBy: string, order: string): void {
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) => req.url === API && req.params.get('limit') === String(PRODUCTS_PAGE_SIZE),
    );

    // Verify the sorting parameters explicitly.
    expect(request.request.params.get('sortBy')).toBe(sortBy);
    expect(request.request.params.get('order')).toBe(order);

    request.flush({
      products: [],
      total: 0,
      skip: 0,
      limit: PRODUCTS_PAGE_SIZE,
    });
  }

  it('should sort products by rating in descending order', () => {
    createSortedResource('rating-desc');

    expectSortingRequest('rating', 'desc');
  });

  it('should sort products by rating in ascending order', () => {
    createSortedResource('rating-asc');

    expectSortingRequest('rating', 'asc');
  });

  it('should sort products by stock in descending order', () => {
    createSortedResource('stock-desc');

    expectSortingRequest('stock', 'desc');
  });

  it('should sort products by stock in ascending order', () => {
    createSortedResource('stock-asc');

    expectSortingRequest('stock', 'asc');
  });
});
