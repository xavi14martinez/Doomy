import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CartService } from '../../features/cart/services/cart.service';
import type { Product } from '../../features/products/models/product';
import { StoreHeader } from './store-header';

describe('StoreHeader', () => {
  let fixture: ComponentFixture<StoreHeader>;
  let cartService: CartService;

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

  it('should display the Doomy brand', () => {
    expect(fixture.nativeElement.textContent).toContain('doomy');
  });

  it('should not render category navigation', () => {
    expect(fixture.nativeElement.querySelector('.store-header__categories')).toBeNull();
    expect(fixture.nativeElement.querySelector('.store-header__category')).toBeNull();
  });

  it('should render the account button before the cart button', () => {
    const actions: HTMLElement = fixture.nativeElement.querySelector('.store-header__actions');

    expect(actions.children[0].tagName.toLowerCase()).toBe('app-cart-button');
    expect(actions.children[1].tagName.toLowerCase()).toBe('app-account-button');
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

  it('should open the account sidebar with the current customer information', () => {
    const accountButton: HTMLButtonElement =
      fixture.nativeElement.querySelector('.store-header__account');

    accountButton.click();
    fixture.detectChanges();

    const sidebar: HTMLElement = fixture.nativeElement.querySelector(
      'app-account-sidebar .account-sidebar',
    );

    expect(sidebar).not.toBeNull();
    expect(sidebar.textContent).toContain('Lucas Fernández Vidal');
    expect(sidebar.textContent).toContain('lucas.fernandez@example.com');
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
