import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import type { ProductDetail } from '../../models/product';
import { ProductComparison } from './product-comparison';

describe('ProductComparison', () => {
  const API = 'https://dummyjson.com/products';

  let httpTesting: HttpTestingController;

  const product: ProductDetail = {
    id: 1,
    title: 'Original product',
    description: 'Original description',
    category: 'beauty',
    price: 19.99,
    stock: 10,
    thumbnail: 'https://example.com/original.jpg',
    brand: 'Brand A',
    sku: 'SKU-001',
    rating: 4.5,
    discountPercentage: 10,
    tags: ['beauty'],
    images: [],
    warrantyInformation: '2 years',
    shippingInformation: 'Ships in 2 days',
    availabilityStatus: 'In Stock',
    returnPolicy: '30 days',
    weight: 100,
    dimensions: {
      width: 10,
      height: 20,
      depth: 5,
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductComparison],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  function createComponent() {
    const fixture = TestBed.createComponent(ProductComparison);

    fixture.componentRef.setInput('product', product);
    fixture.detectChanges();

    return fixture;
  }

  async function flushCategoryRequest(products: object[], total: number): Promise<void> {
    const request = httpTesting.expectOne(
      (req) => req.url === `${API}/category/beauty` && req.params.get('limit') === '0',
    );

    request.flush({
      products,
      total,
      skip: 0,
      limit: 0,
    });
  }

  it('should request products from the original product category', async () => {
    const fixture = createComponent();

    await flushCategoryRequest(
      [
        {
          id: 1,
          title: 'Original product',
          description: 'Original description',
          category: 'beauty',
          price: 19.99,
          stock: 10,
          thumbnail: 'https://example.com/original.jpg',
        },
        {
          id: 2,
          title: 'Alternative product',
          description: 'Alternative description',
          category: 'beauty',
          price: 29.99,
          stock: 5,
          thumbnail: 'https://example.com/alternative.jpg',
          brand: 'Brand B',
          rating: 4.8,
          discountPercentage: 15,
        },
        {
          id: 3,
          title: 'Another alternative',
          description: 'Another description',
          category: 'beauty',
          price: 39.99,
          stock: 8,
          thumbnail: 'https://example.com/another.jpg',
        },
      ],
      3,
    );

    await fixture.whenStable();
    fixture.detectChanges();

    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-comparison__select',
    );

    expect(fixture.nativeElement.textContent).toContain('Original product');
    expect(fixture.nativeElement.textContent).toContain('Alternative product');

    // Both alternatives must be available in the selector.
    expect(select).not.toBeNull();
    expect(select.textContent).toContain('Alternative product');
    expect(select.textContent).toContain('Another alternative');

    // The initial comparison must use the first alternative.
    expect(select.value).toBe('2');
  });

  it('should allow changing the alternative product', async () => {
    const fixture = createComponent();

    await flushCategoryRequest(
      [
        {
          id: 1,
          title: 'Original product',
          description: 'Original description',
          category: 'beauty',
          price: 19.99,
          stock: 10,
          thumbnail: 'https://example.com/original.jpg',
        },
        {
          id: 2,
          title: 'Alternative product',
          description: 'Alternative description',
          category: 'beauty',
          price: 29.99,
          stock: 5,
          thumbnail: 'https://example.com/alternative.jpg',
        },
        {
          id: 3,
          title: 'Another alternative',
          description: 'Another description',
          category: 'beauty',
          price: 39.99,
          stock: 8,
          thumbnail: 'https://example.com/another.jpg',
        },
      ],
      3,
    );

    await fixture.whenStable();
    fixture.detectChanges();

    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-comparison__select',
    );

    expect(select).not.toBeNull();

    select.value = '3';
    select.dispatchEvent(new Event('change'));

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Another alternative');
  });

  it('should emit close when clicking the close button', async () => {
    const fixture = createComponent();
    const close = vi.fn();

    fixture.componentInstance.comparisonClosed.subscribe(close);

    await flushCategoryRequest([], 0);
    await fixture.whenStable();

    fixture.detectChanges();

    fixture.nativeElement.querySelector('.product-comparison__close').click();

    expect(close).toHaveBeenCalledOnce();
  });

  it('should show an empty state when the category has no alternative products', async () => {
    const fixture = createComponent();

    await flushCategoryRequest(
      [
        {
          id: 1,
          title: 'Original product',
          description: 'Original description',
          category: 'beauty',
          price: 19.99,
          stock: 10,
          thumbnail: 'https://example.com/original.jpg',
        },
      ],
      1,
    );

    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      'No hay otros productos disponibles en esta categoría.',
    );
  });
});
