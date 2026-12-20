import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CartService } from '../../features/cart/services/cart.service';
import type { Product } from '../../features/products/models/product';
import { StoreHeader } from './store-header';

const CATEGORY_SLUGS = [
  'beauty',
  'fragrances',
  'furniture',
  'groceries',
  'home-decoration',
  'kitchen-accessories',
  'laptops',
  'mens-shirts',
  'mens-shoes',
  'mens-watches',
  'mobile-accessories',
  'motorcycle',
  'skin-care',
  'smartphones',
  'sports-accessories',
  'sunglasses',
  'tablets',
  'tops',
  'vehicle',
  'womens-bags',
  'womens-dresses',
  'womens-jewellery',
  'womens-shoes',
  'womens-watches',
];

describe('StoreHeader', () => {
  let fixture: ComponentFixture<StoreHeader>;
  let cartService: CartService;
  let httpTestingController: HttpTestingController;

  function createProduct(): Product {
    return {
      id: 1,
      title: 'Test Product',
      description: 'A product used in unit tests.',
      category: 'beauty',
      price: 19.99,
      stock: 10,
      thumbnail: 'https://example.com/product.jpg',
    };
  }

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [StoreHeader],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    cartService = TestBed.inject(CartService);
    httpTestingController = TestBed.inject(HttpTestingController);

    fixture = TestBed.createComponent(StoreHeader);
    fixture.detectChanges();

    const categoriesRequest = httpTestingController.expectOne(
      'https://dummyjson.com/products/category-list',
    );

    categoriesRequest.flush(CATEGORY_SLUGS);

    // Wait for httpResource and its dependent computed view to stabilize.
    await fixture.whenStable();
    fixture.detectChanges();
  });

  afterEach(() => {
    httpTestingController.verify();
    localStorage.clear();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the Doomy brand', () => {
    expect(fixture.nativeElement.textContent).toContain('doomy');
  });

  it('should not display the old generic home and catalogue navigation', () => {
    expect(fixture.nativeElement.querySelector('.store-header__navigation')).toBeNull();
  });

  it('should display all categories returned by the API', () => {
    const categories = fixture.nativeElement.querySelectorAll(
      '.store-header__category:not(.store-header__category--all)',
    );

    expect(categories.length).toBe(CATEGORY_SLUGS.length);
  });

  it('should display translated category labels', () => {
    const navigationText = fixture.nativeElement.querySelector(
      '.store-header__categories',
    ).textContent;

    expect(navigationText).toContain('Belleza');
    expect(navigationText).toContain('Alimentación');
    expect(navigationText).toContain('Decoración del hogar');
    expect(navigationText).toContain('Teléfonos móviles');
    expect(navigationText).toContain('Joyería de mujer');
  });

  it('should link categories to the catalogue using their original API slugs', () => {
    const categoryLink: HTMLAnchorElement =
      fixture.nativeElement.querySelector('.store-header__category');

    expect(categoryLink.getAttribute('href')).toContain('/catalog');
    expect(categoryLink.getAttribute('href')).toContain('category=beauty');
  });

  it('should display the link to the complete catalogue', () => {
    const allCategoriesLink: HTMLAnchorElement = fixture.nativeElement.querySelector(
      '.store-header__category--all',
    );

    expect(allCategoriesLink).not.toBeNull();
    expect(allCategoriesLink.getAttribute('href')).toBe('/catalog');
    expect(allCategoriesLink.textContent).toContain('Ver todo');
  });

  it('should provide a cart link', () => {
    const cartLink: HTMLAnchorElement = fixture.nativeElement.querySelector('.store-header__cart');

    expect(cartLink.getAttribute('href')).toBe('/cart');
  });

  it('should display the cart item count when the cart is not empty', () => {
    cartService.addItem(createProduct(), 2);
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('.store-header__cart-count').textContent.trim(),
    ).toBe('2');
  });

  it('should hide the cart item count when the cart is empty', () => {
    expect(fixture.nativeElement.querySelector('.store-header__cart-count')).toBeNull();
  });

  it('should open the simulated account sidebar', () => {
    const accountButton: HTMLButtonElement =
      fixture.nativeElement.querySelector('.store-header__account');

    accountButton.click();
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('app-account-sidebar .account-sidebar'),
    ).not.toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Alex Morgan');
    expect(accountButton.getAttribute('aria-expanded')).toBe('true');
  });

  it('should close the account sidebar when the child component emits closed', () => {
    fixture.nativeElement.querySelector('.store-header__account').click();
    fixture.detectChanges();

    fixture.nativeElement.querySelector('.account-sidebar__close').click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.account-sidebar')).toBeNull();
    expect(
      fixture.nativeElement.querySelector('.store-header__account').getAttribute('aria-expanded'),
    ).toBe('false');
  });

  it('should not render a global search form', () => {
    expect(fixture.nativeElement.querySelector('.store-header__search')).toBeNull();
  });
});
