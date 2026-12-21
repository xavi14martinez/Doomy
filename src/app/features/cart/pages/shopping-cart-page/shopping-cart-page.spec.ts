import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import type { Product } from '../../../products/models/product';
import { CartService } from '../../services/cart.service';
import { ShoppingCartPage } from './shopping-cart-page';

describe('ShoppingCartPage', () => {
  let cartService: CartService;
  let fixture: ComponentFixture<ShoppingCartPage>;

  /** Creates a product fixture for shopping cart page tests. */
  function createProduct(overrides: Partial<Product> = {}): Product {
    return {
      id: 1,
      title: 'Test Smartphone',
      description: 'A smartphone for testing purposes.',
      category: 'smartphones',
      price: 499.99,
      stock: 10,
      thumbnail: 'https://example.com/smartphone.jpg',
      ...overrides,
    };
  }

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [ShoppingCartPage],
      providers: [provideRouter([])],
    }).compileComponents();

    cartService = TestBed.inject(CartService);
    fixture = TestBed.createComponent(ShoppingCartPage);
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the empty cart component when the cart has no items', () => {
    expect(fixture.nativeElement.querySelector('app-cart-empty-state')).not.toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Tu carrito está vacío');
  });

  it('should display cart items and their line totals', () => {
    cartService.addItem(createProduct(), 2);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Test Smartphone');
    expect(fixture.nativeElement.querySelectorAll('app-cart-item')).toHaveLength(1);
    expect(fixture.nativeElement.querySelector('app-cart-empty-state')).toBeNull();
    expect(fixture.nativeElement.querySelector('.cart-item__line-total').textContent).toContain(
      '999.98',
    );
  });

  it('should increase the quantity of a cart item', () => {
    cartService.addItem(createProduct());
    fixture.detectChanges();

    const increaseButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.cart-item__quantity-button--increase',
    );

    increaseButton.click();
    fixture.detectChanges();

    expect(cartService.items()[0].quantity).toBe(2);
  });

  it('should decrease the quantity of a cart item', () => {
    cartService.addItem(createProduct(), 2);
    fixture.detectChanges();

    const decreaseButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.cart-item__quantity-button:not(.cart-item__quantity-button--increase)',
    );

    decreaseButton.click();
    fixture.detectChanges();

    expect(cartService.items()[0].quantity).toBe(1);
  });

  it('should not decrease the quantity below one', () => {
    cartService.addItem(createProduct());
    fixture.detectChanges();

    const decreaseButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.cart-item__quantity-button:not(.cart-item__quantity-button--increase)',
    );

    expect(decreaseButton.disabled).toBe(true);
    expect(cartService.items()[0].quantity).toBe(1);
  });

  it('should remove an item from the cart', () => {
    cartService.addItem(createProduct());
    fixture.detectChanges();

    const removeButton: HTMLButtonElement =
      fixture.nativeElement.querySelector('.cart-item__remove');

    removeButton.click();
    fixture.detectChanges();

    expect(cartService.items()).toEqual([]);
    expect(fixture.nativeElement.querySelector('app-cart-empty-state')).not.toBeNull();
  });

  it('should clear all cart items', () => {
    cartService.addItem(createProduct());
    cartService.addItem(createProduct({ id: 2, title: 'Test Laptop' }));
    fixture.detectChanges();

    const clearButton: HTMLButtonElement =
      fixture.nativeElement.querySelector('.shopping-cart__clear');

    clearButton.click();
    fixture.detectChanges();

    expect(cartService.items()).toEqual([]);
    expect(fixture.nativeElement.querySelector('app-cart-empty-state')).not.toBeNull();
  });

  it('should disable the increase button when the product stock is reached', () => {
    cartService.addItem(createProduct({ stock: 1 }));
    fixture.detectChanges();

    const increaseButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.cart-item__quantity-button--increase',
    );

    expect(increaseButton.disabled).toBe(true);
  });

  it('should display the cart summary', () => {
    cartService.addItem(createProduct());
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-cart-summary')).not.toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Resumen del pedido');
  });
});
