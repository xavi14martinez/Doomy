import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ProductList } from './product-list';

describe('ProductList', () => {
  let httpTesting: HttpTestingController;

  const API = 'https://dummyjson.com/products';
  const PAGE_SIZE = 12;
  const SEARCH_DEBOUNCE_MS = 500;

  const CATEGORIES = ['beauty', 'fragrances'];

  function createProducts(startId: number, count: number) {
    return Array.from({ length: count }, (_, index) => {
      const id = startId + index;

      return {
        id,
        title: `Test Product ${id}`,
        description: `Description for product ${id}`,
        category: 'beauty',
        price: 19.99,
        stock: 10,
        thumbnail: `https://example.com/product-${id}.jpg`,
      };
    });
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductList],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  /**
   * Creates the component and resolves its initial API requests.
   */
  async function createComponent(total = 1, products = createProducts(1, 1)) {
    const fixture = TestBed.createComponent(ProductList);

    fixture.detectChanges();

    httpTesting.expectOne(`${API}/category-list`).flush(CATEGORIES);

    httpTesting
      .expectOne(
        (request) =>
          request.url === API &&
          request.params.get('limit') === String(PAGE_SIZE) &&
          request.params.get('skip') === '0',
      )
      .flush({
        products,
        total,
        skip: 0,
        limit: PAGE_SIZE,
      });

    await fixture.whenStable();
    fixture.detectChanges();

    return fixture;
  }

  it('should create the component', () => {
    const fixture = TestBed.createComponent(ProductList);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the products returned by the API', async () => {
    const fixture = await createComponent();

    expect(fixture.nativeElement.textContent).toContain('Test Product 1');
    expect(fixture.nativeElement.textContent).toContain('19.99');
  });

  it('should display the available categories with Spanish labels', async () => {
    const fixture = await createComponent();

    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category-select',
    );

    const options = Array.from(select.options).map((option) => option.textContent?.trim() ?? '');

    expect(options).toContain('Belleza');
    expect(options).toContain('Perfumes');
    expect(options).not.toContain('beauty');
    expect(options).not.toContain('fragrances');
  });

  it('should preserve the original category slugs in the selector values', async () => {
    const fixture = await createComponent();

    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category-select',
    );

    const values = Array.from(select.options).map((option) => option.value);

    expect(values).toContain('beauty');
    expect(values).toContain('fragrances');
  });

  it('should display the first pagination page', async () => {
    const fixture = await createComponent();

    expect(fixture.nativeElement.textContent).toContain('Página 1 de 1');
  });

  it('should disable the previous page button on the first page', async () => {
    const fixture = await createComponent();

    const previousButton: HTMLButtonElement =
      fixture.nativeElement.querySelector('.pagination__button');

    expect(previousButton.disabled).toBe(true);
  });

  it('should display an empty state when the API returns no products', async () => {
    const fixture = TestBed.createComponent(ProductList);

    fixture.detectChanges();

    httpTesting.expectOne(`${API}/category-list`).flush([]);

    httpTesting
      .expectOne((request) => request.url === API)
      .flush({
        products: [],
        total: 0,
        skip: 0,
        limit: PAGE_SIZE,
      });

    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('No hay productos disponibles.');
  });

  it('should search products after the debounce period', async () => {
    const fixture = await createComponent();

    const searchInput: HTMLInputElement = fixture.nativeElement.querySelector(
      '.product-list__search-input',
    );

    searchInput.value = 'phone';
    searchInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    await new Promise((resolve) => setTimeout(resolve, SEARCH_DEBOUNCE_MS - 50));

    httpTesting.expectNone((request) => request.url === `${API}/search`);

    await new Promise((resolve) => setTimeout(resolve, 100));

    const request = httpTesting.expectOne(
      (req) =>
        req.url === `${API}/search` &&
        req.params.get('q') === 'phone' &&
        req.params.get('limit') === String(PAGE_SIZE) &&
        req.params.get('skip') === '0',
    );

    request.flush({
      products: createProducts(101, 1),
      total: 1,
      skip: 0,
      limit: PAGE_SIZE,
    });

    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Test Product 101');
  });

  it('should filter products by the selected category', async () => {
    const fixture = await createComponent();

    const categorySelect: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category-select',
    );

    categorySelect.value = 'beauty';
    categorySelect.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    const request = httpTesting.expectOne(
      (req) =>
        req.url === `${API}/category/beauty` &&
        req.params.get('limit') === String(PAGE_SIZE) &&
        req.params.get('skip') === '0',
    );

    request.flush({
      products: createProducts(201, 2),
      total: 2,
      skip: 0,
      limit: PAGE_SIZE,
    });

    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Test Product 201');
    expect(fixture.nativeElement.textContent).toContain('Test Product 202');
  });

  it('should request twelve products per page', async () => {
    const fixture = TestBed.createComponent(ProductList);

    fixture.detectChanges();

    httpTesting.expectOne(`${API}/category-list`).flush(CATEGORIES);

    const request = httpTesting.expectOne(
      (req) =>
        req.url === API && req.params.get('limit') === '12' && req.params.get('skip') === '0',
    );

    request.flush({
      products: createProducts(1, PAGE_SIZE),
      total: 25,
      skip: 0,
      limit: PAGE_SIZE,
    });

    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Test Product 1');
  });

  it('should navigate to the next page', async () => {
    const fixture = await createComponent(25, createProducts(1, PAGE_SIZE));

    const nextButton: HTMLButtonElement =
      fixture.nativeElement.querySelectorAll('.pagination__button')[1];

    expect(nextButton.disabled).toBe(false);

    nextButton.click();
    fixture.detectChanges();

    const request = httpTesting.expectOne(
      (req) =>
        req.url === API &&
        req.params.get('limit') === String(PAGE_SIZE) &&
        req.params.get('skip') === '12',
    );

    request.flush({
      products: createProducts(13, PAGE_SIZE),
      total: 25,
      skip: 12,
      limit: PAGE_SIZE,
    });

    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Página 2 de 3');
    expect(fixture.nativeElement.textContent).toContain('Test Product 13');
  });

  it('should navigate back to the previous page', async () => {
    const fixture = await createComponent(25, createProducts(1, PAGE_SIZE));

    const nextButton: HTMLButtonElement =
      fixture.nativeElement.querySelectorAll('.pagination__button')[1];

    nextButton.click();
    fixture.detectChanges();

    httpTesting
      .expectOne((req) => req.url === API && req.params.get('skip') === '12')
      .flush({
        products: createProducts(13, PAGE_SIZE),
        total: 25,
        skip: 12,
        limit: PAGE_SIZE,
      });

    await fixture.whenStable();
    fixture.detectChanges();

    const previousButton: HTMLButtonElement =
      fixture.nativeElement.querySelectorAll('.pagination__button')[0];

    expect(previousButton.disabled).toBe(false);

    previousButton.click();
    fixture.detectChanges();

    const request = httpTesting.expectOne(
      (req) => req.url === API && req.params.get('skip') === '0',
    );

    request.flush({
      products: createProducts(1, PAGE_SIZE),
      total: 25,
      skip: 0,
      limit: PAGE_SIZE,
    });

    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Página 1 de 3');
  });
});
