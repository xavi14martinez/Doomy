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

  it('should display the catalog navigation link', () => {
    const navigationLink = fixture.nativeElement.querySelector(
      '.store-header__navigation a:first-child',
    );

    expect(navigationLink).not.toBeNull();
    expect(navigationLink.getAttribute('href')).toBe('/');
  });

  it('should provide a link to the shopping cart', () => {
    const cartLink: HTMLAnchorElement = fixture.nativeElement.querySelector(
      '.store-header__cart-link',
    );

    expect(cartLink).not.toBeNull();
    expect(cartLink.getAttribute('href')).toBe('/cart');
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

  it('should display the product search form', () => {
    const searchForm = fixture.nativeElement.querySelector('.store-header__search');
    const searchInput = fixture.nativeElement.querySelector('#store-search');

    expect(searchForm).not.toBeNull();
    expect(searchInput).not.toBeNull();
    expect(searchInput.getAttribute('type')).toBe('search');
  });

  it('should update the search term when the user types', () => {
    const searchInput: HTMLInputElement = fixture.nativeElement.querySelector('#store-search');

    searchInput.value = 'laptop';
    searchInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(fixture.componentInstance['searchTerm']()).toBe('laptop');
  });

  it('should emit the search term when the form is submitted', () => {
    const searchInput: HTMLInputElement = fixture.nativeElement.querySelector('#store-search');
    const searchForm: HTMLFormElement =
      fixture.nativeElement.querySelector('.store-header__search');

    const searchSpy = vi.spyOn(fixture.componentInstance.searchSubmitted, 'emit');

    searchInput.value = '  gaming laptop  ';
    searchInput.dispatchEvent(new Event('input'));
    searchForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(searchSpy).toHaveBeenCalledOnce();
    expect(searchSpy).toHaveBeenCalledWith('gaming laptop');
  });

  it('should not emit an empty search term', () => {
    const searchForm: HTMLFormElement =
      fixture.nativeElement.querySelector('.store-header__search');

    const searchSpy = vi.spyOn(fixture.componentInstance.searchSubmitted, 'emit');

    searchForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(searchSpy).not.toHaveBeenCalled();
  });
});
