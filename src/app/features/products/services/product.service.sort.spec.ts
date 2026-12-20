import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';

import { ProductService, ProductSortOption, PRODUCTS_PAGE_SIZE } from './product.service';

const API = 'https://dummyjson.com/products';

describe('ProductService sorting', () => {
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

  it('should not add sorting parameters by default', () => {
    createSortedResource('default');

    // Trigger the httpResource effect before inspecting the request.
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) =>
        req.url === API &&
        req.params.get('limit') === String(PRODUCTS_PAGE_SIZE) &&
        req.params.get('skip') === '0',
    );

    expect(request.request.params.has('sortBy')).toBe(false);
    expect(request.request.params.has('order')).toBe(false);

    request.flush({
      products: [],
      total: 0,
      skip: 0,
      limit: PRODUCTS_PAGE_SIZE,
    });
  });

  it('should sort products by price in ascending order', () => {
    createSortedResource('price-asc');

    // Trigger the resource request using the selected sorting option.
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) => req.url === API && req.params.get('limit') === String(PRODUCTS_PAGE_SIZE),
    );

    expect(request.request.params.get('sortBy')).toBe('price');
    expect(request.request.params.get('order')).toBe('asc');

    request.flush({
      products: [],
      total: 0,
      skip: 0,
      limit: PRODUCTS_PAGE_SIZE,
    });
  });

  it('should sort products by price in descending order', () => {
    createSortedResource('price-desc');

    // Trigger the resource request using the selected sorting option.
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) => req.url === API && req.params.get('limit') === String(PRODUCTS_PAGE_SIZE),
    );

    expect(request.request.params.get('sortBy')).toBe('price');
    expect(request.request.params.get('order')).toBe('desc');

    request.flush({
      products: [],
      total: 0,
      skip: 0,
      limit: PRODUCTS_PAGE_SIZE,
    });
  });

  it('should sort products by title in ascending order', () => {
    createSortedResource('title-asc');

    // Trigger the resource request using the selected sorting option.
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) => req.url === API && req.params.get('limit') === String(PRODUCTS_PAGE_SIZE),
    );

    expect(request.request.params.get('sortBy')).toBe('title');
    expect(request.request.params.get('order')).toBe('asc');

    request.flush({
      products: [],
      total: 0,
      skip: 0,
      limit: PRODUCTS_PAGE_SIZE,
    });
  });

  it('should sort products by title in descending order', () => {
    createSortedResource('title-desc');

    // Trigger the resource request using the selected sorting option.
    TestBed.tick();

    const request = httpTesting.expectOne(
      (req) => req.url === API && req.params.get('limit') === String(PRODUCTS_PAGE_SIZE),
    );

    expect(request.request.params.get('sortBy')).toBe('title');
    expect(request.request.params.get('order')).toBe('desc');

    request.flush({
      products: [],
      total: 0,
      skip: 0,
      limit: PRODUCTS_PAGE_SIZE,
    });
  });
});
