import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import type { CartItem } from '../../models/cart-item';
import type { Product } from '../../../products/models/product';
import { CartItemComponent } from './cart-item';

describe('CartItemComponent', () => {
  let fixture: ComponentFixture<CartItemComponent>;

  const product: Product = {
    id: 1,
    title: 'Test Smartphone',
    description: 'A smartphone for testing purposes.',
    category: 'smartphones',
    price: 499.99,
    stock: 10,
    thumbnail: 'https://example.com/smartphone.jpg',
  };

  const cartItem: CartItem = {
    product,
    quantity: 2,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartItemComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CartItemComponent);
    fixture.componentRef.setInput('item', cartItem);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the product information', () => {
    expect(fixture.nativeElement.textContent).toContain('Test Smartphone');
    expect(fixture.nativeElement.textContent).toContain('smartphones');
    expect(fixture.nativeElement.textContent).toContain('499.99');
  });

  it('should display the current quantity', () => {
    expect(fixture.nativeElement.querySelector('.cart-item__quantity-value').textContent).toContain(
      '2',
    );
  });

  it('should display the calculated line total', () => {
    expect(fixture.nativeElement.querySelector('.cart-item__line-total').textContent).toContain(
      '999.98',
    );
  });

  it('should emit the cart item when decreasing the quantity', () => {
    const spy = vi.spyOn(fixture.componentInstance.decrease, 'emit');

    const button: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.cart-item__quantity-button:not(.cart-item__quantity-button--increase)',
    );

    button.click();

    expect(spy).toHaveBeenCalledWith(cartItem);
  });

  it('should emit the cart item when increasing the quantity', () => {
    const spy = vi.spyOn(fixture.componentInstance.increase, 'emit');

    const button: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.cart-item__quantity-button--increase',
    );

    button.click();

    expect(spy).toHaveBeenCalledWith(cartItem);
  });

  it('should emit the product identifier when removing the item', () => {
    const spy = vi.spyOn(fixture.componentInstance.remove, 'emit');

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('.cart-item__remove');

    button.click();

    expect(spy).toHaveBeenCalledWith(product.id);
  });

  it('should disable decreasing when the quantity is one', () => {
    fixture.componentRef.setInput('item', { ...cartItem, quantity: 1 });
    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.cart-item__quantity-button:not(.cart-item__quantity-button--increase)',
    );

    expect(button.disabled).toBe(true);
  });

  it('should disable increasing when the product stock is reached', () => {
    fixture.componentRef.setInput('item', {
      ...cartItem,
      product: { ...product, stock: 2 },
    });
    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.cart-item__quantity-button--increase',
    );

    expect(button.disabled).toBe(true);
  });
});
