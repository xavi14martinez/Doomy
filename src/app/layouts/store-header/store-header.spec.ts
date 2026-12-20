import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CartService } from '../../features/cart/services/cart.service';
import type { Product } from '../../features/products/models/product';
import { StoreHeader } from './store-header';

describe('StoreHeader', () => {
  let fixture: ComponentFixture<StoreHeader>;
  let cartService: CartService;

  /** Creates a product fixture for header cart tests. */
  function createProduct(): Product {
    return {
      id: 1,
      title: 'Test Smartphone',
      description: 'A smartphone for testing purposes.',
      category: 'smartphones',
      price: 499.99,
      stock: 10,
      thumbnail: 'https://example.com/smartphone.jpg',
    };
  }

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [StoreHeader],
      providers: [provideRouter([])],
    }).compileComponents();

    cartService = TestBed.inject(CartService);
    fixture = TestBed.createComponent(StoreHeader);
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the marketplace brand', () => {
    const brand = fixture.nativeElement.querySelector('.store-header__brand');

    expect(brand).not.toBeNull();
    expect(brand.textContent).toContain('TechMarket');
  });

  it('should provide a home navigation link', () => {
    const homeLink: HTMLAnchorElement = fixture.nativeElement.querySelector(
      '.store-header__navigation a:first-child',
    );

    expect(homeLink.getAttribute('href')).toBe('/');
  });

  it('should provide a catalogue navigation link', () => {
    const catalogLink: HTMLAnchorElement = fixture.nativeElement.querySelector(
      '.store-header__navigation a:nth-child(2)',
    );

    expect(catalogLink.getAttribute('href')).toBe('/catalog');
  });

  it('should provide a cart icon link', () => {
    const cartLink: HTMLAnchorElement = fixture.nativeElement.querySelector(
      '.store-header__cart-link',
    );

    expect(cartLink.getAttribute('href')).toBe('/cart');
    expect(cartLink.querySelector('svg')).not.toBeNull();
  });

  it('should display the cart item count when the cart is not empty', () => {
    cartService.addItem(createProduct(), 2);
    fixture.detectChanges();

    const cartCount = fixture.nativeElement.querySelector('.store-header__cart-count');

    expect(cartCount).not.toBeNull();
    expect(cartCount.textContent.trim()).toBe('2');
  });

  it('should hide the cart item count when the cart is empty', () => {
    expect(fixture.nativeElement.querySelector('.store-header__cart-count')).toBeNull();
  });

  it('should not render a global search form', () => {
    expect(fixture.nativeElement.querySelector('.store-header__search')).toBeNull();
  });
});
