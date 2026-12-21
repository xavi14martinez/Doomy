import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import type { CartItem } from '../../models/cart-item';
import { CheckoutOrderSummary } from './checkout-order-summary';

describe('CheckoutOrderSummary', () => {
  let fixture: ComponentFixture<CheckoutOrderSummary>;

  const items: CartItem[] = [
    {
      product: {
        id: 1,
        title: 'Test Smartphone',
        description: 'A smartphone for testing purposes.',
        category: 'smartphones',
        price: 499.99,
        stock: 10,
        thumbnail: 'https://example.com/smartphone.jpg',
      },
      quantity: 2,
    },
    {
      product: {
        id: 2,
        title: 'Test Headphones',
        description: 'Headphones for testing purposes.',
        category: 'accessories',
        price: 49.99,
        stock: 20,
        thumbnail: 'https://example.com/headphones.jpg',
      },
      quantity: 1,
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutOrderSummary],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CheckoutOrderSummary);
    fixture.componentRef.setInput('items', items);
    fixture.componentRef.setInput('subtotal', 1049.97);

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the checkout summary heading', () => {
    expect(fixture.nativeElement.textContent).toContain('Resumen de tu compra');
  });

  it('should display every product and its quantity', () => {
    const content = fixture.nativeElement.textContent;

    expect(content).toContain('2 × Test Smartphone');
    expect(content).toContain('1 × Test Headphones');
  });

  it('should display each product line total', () => {
    const content = fixture.nativeElement.textContent;

    expect(content).toContain('$999.98');
    expect(content).toContain('$49.99');
  });

  it('should display the subtotal and total', () => {
    const content = fixture.nativeElement.textContent;

    expect(content).toContain('Subtotal');
    expect(content).toContain('Total');
    expect(content.match(/\$1,049\.97/g)).toHaveLength(2);
  });

  it('should display free shipping', () => {
    expect(fixture.nativeElement.textContent).toContain('EnvíoGratis');
  });

  it('should provide a link back to the shopping cart', () => {
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector(
      '.checkout-order-summary__back-link',
    );

    expect(link).not.toBeNull();
    expect(link.getAttribute('href')).toBe('/cart');
  });
});
