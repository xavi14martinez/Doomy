import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { CartService } from '../../../cart/services/cart.service';
import { ProductDetail } from './product-detail';

describe('ProductDetail', () => {
  const API = 'https://dummyjson.com/products';

  let httpTesting: HttpTestingController;
  let harness: RouterTestingHarness;
  let cartService: CartService;

  const mockProduct = {
    id: 1,
    title: 'Test Product',
    description: 'A product used for testing.',
    category: 'beauty',
    price: 19.99,
    stock: 10,
    thumbnail: 'https://example.com/thumbnail.jpg',
    brand: 'Test Brand',
    sku: 'TEST-001',
    rating: 4.5,
    discountPercentage: 10,
    tags: ['beauty', 'skincare'],
    images: ['https://example.com/image-1.jpg', 'https://example.com/image-2.jpg'],
    warrantyInformation: '2 years warranty',
    shippingInformation: 'Ships in 2 days',
    availabilityStatus: 'In Stock',
    returnPolicy: '30 days return policy',
  };

  const relatedProducts = [
    {
      id: 1,
      title: 'Test Product',
      description: 'Current product',
      category: 'beauty',
      price: 19.99,
      stock: 10,
      thumbnail: 'https://example.com/current.jpg',
    },
    {
      id: 2,
      title: 'Related Product 1',
      description: 'First related product',
      category: 'beauty',
      price: 29.99,
      stock: 5,
      thumbnail: 'https://example.com/related-1.jpg',
    },
    {
      id: 3,
      title: 'Related Product 2',
      description: 'Second related product',
      category: 'beauty',
      price: 39.99,
      stock: 8,
      thumbnail: 'https://example.com/related-2.jpg',
    },
  ];

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [ProductDetail],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([
          { path: 'products/:id', component: ProductDetail },
          { path: 'products', component: ProductDetail },
        ]),
      ],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    cartService = TestBed.inject(CartService);
  });

  afterEach(() => {
    httpTesting.verify();
    localStorage.clear();
  });

  async function createComponent(): Promise<HTMLElement> {
    harness = await RouterTestingHarness.create('/products/1');

    const productRequest = httpTesting.expectOne(`${API}/1`);
    productRequest.flush(mockProduct);

    // Allow the product resource response to propagate to its dependent signals.
    await Promise.resolve();
    TestBed.tick();
    harness.detectChanges();

    const relatedRequest = httpTesting.expectOne(
      (req) => req.url === `${API}/category/beauty` && req.params.get('limit') === '0',
    );

    relatedRequest.flush({
      products: relatedProducts,
      total: relatedProducts.length,
      skip: 0,
      limit: relatedProducts.length,
    });

    await harness.fixture.whenStable();
    harness.detectChanges();

    return harness.routeNativeElement as HTMLElement;
  }

  it('should render the extracted product gallery and information components', async () => {
    const element = await createComponent();

    expect(element.querySelector('app-product-gallery')).toBeTruthy();
    expect(element.querySelector('app-product-information')).toBeTruthy();
  });

  it('should display the product details', async () => {
    const element = await createComponent();

    expect(element.textContent).toContain('Test Product');
    expect(element.textContent).toContain('Test Brand');
    expect(element.textContent).toContain('TEST-001');
    expect(element.textContent).toContain('A product used for testing.');
  });

  it('should display the product price and discount', async () => {
    const element = await createComponent();

    expect(element.querySelector('.product-information__price')?.textContent).toContain('19.99');
    expect(element.querySelector('.product-information__discount')?.textContent).toContain('10');
  });

  it('should display the product rating and stock', async () => {
    const element = await createComponent();

    expect(element.querySelector('.product-information__rating')?.textContent).toContain('4.5');
    expect(element.querySelector('.product-information__stock')?.textContent).toContain(
      'Stock: 10',
    );
  });

  it('should display the product tags', async () => {
    const element = await createComponent();

    const tags = Array.from(element.querySelectorAll('.product-information__tags li')).map((tag) =>
      tag.textContent?.trim(),
    );

    expect(tags).toEqual(['beauty', 'skincare']);
  });

  it('should display shipping, warranty and return information', async () => {
    const element = await createComponent();

    expect(element.textContent).toContain('Ships in 2 days');
    expect(element.textContent).toContain('2 years warranty');
    expect(element.textContent).toContain('30 days return policy');
  });

  it('should display the product thumbnail as the initial image', async () => {
    const element = await createComponent();

    const mainImage = element.querySelector('.product-gallery__image') as HTMLImageElement;

    expect(mainImage.src).toBe(mockProduct.thumbnail);
  });

  it('should display the additional product images', async () => {
    const element = await createComponent();

    const thumbnails = element.querySelectorAll('.product-gallery__thumb-button');

    expect(thumbnails.length).toBe(2);
  });

  it('should update the main image when selecting a thumbnail', async () => {
    const element = await createComponent();

    const thumbnails = element.querySelectorAll(
      '.product-gallery__thumb-button',
    ) as NodeListOf<HTMLButtonElement>;

    thumbnails[1].click();

    harness.detectChanges();

    const mainImage = element.querySelector('.product-gallery__image') as HTMLImageElement;

    expect(mainImage.src).toBe(mockProduct.images[1]);
    expect(thumbnails[1].getAttribute('aria-pressed')).toBe('true');
  });

  it('should add the product to the cart through the information component', async () => {
    const element = await createComponent();

    const addButton = element.querySelector(
      '.product-information__add-button',
    ) as HTMLButtonElement;

    addButton.click();
    harness.detectChanges();

    expect(cartService.items()).toHaveLength(1);
    expect(cartService.items()[0].product.id).toBe(mockProduct.id);
    expect(cartService.items()[0].quantity).toBe(1);
    expect(element.textContent).toContain('se ha añadido al carrito');
  });

  it('should display related products from the same category', async () => {
    const element = await createComponent();

    expect(element.querySelector('app-related-products')).toBeTruthy();
    expect(element.textContent).toContain('Related Product 1');
    expect(element.textContent).toContain('Related Product 2');
  });

  it('should not include the current product in related products', async () => {
    const element = await createComponent();

    const cards = element.querySelectorAll('app-related-products app-product-card');

    expect(cards).toHaveLength(2);
    expect(element.querySelector('app-related-products')?.textContent).not.toContain(
      'Current product',
    );
  });

  it('should display an error when the API request fails', async () => {
    harness = await RouterTestingHarness.create('/products/1');

    const request = httpTesting.expectOne(`${API}/1`);

    request.flush(
      { message: 'Product not found' },
      {
        status: 404,
        statusText: 'Not Found',
      },
    );

    await harness.fixture.whenStable();
    harness.detectChanges();

    const element = harness.routeNativeElement as HTMLElement;

    expect(element.textContent).toContain('No se pudo cargar el producto.');
  });

  it('should display an error when the route has no product ID', async () => {
    harness = await RouterTestingHarness.create('/products');

    await harness.fixture.whenStable();
    harness.detectChanges();

    const element = harness.routeNativeElement as HTMLElement;

    expect(element.textContent).toContain('Producto no encontrado.');
    httpTesting.expectNone((request) => request.url.startsWith(API));
  });

  it('should provide a link back to the product catalogue', async () => {
    const element = await createComponent();

    const backLink = element.querySelector('.product-detail__back') as HTMLAnchorElement;

    expect(backLink).toBeTruthy();
    expect(backLink.textContent).toContain('Volver al catálogo');
    expect(backLink.getAttribute('href')).toBe('/catalog');
  });
});
