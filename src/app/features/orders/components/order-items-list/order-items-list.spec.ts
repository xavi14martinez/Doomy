import { CurrencyPipe } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import type { CartItem } from '../../../cart/models/cart-item';
import { OrderItemsList } from './order-items-list';

describe('OrderItemsList', () => {
  let fixture: ComponentFixture<OrderItemsList>;

  const items: CartItem[] = [
    {
      product: {
        id: 1,
        title: 'Test Smartphone',
        description: 'A smartphone for testing.',
        category: 'smartphones',
        price: 499.99,
        stock: 10,
        thumbnail: 'https://example.com/smartphone.jpg',
      },
      quantity: 2,
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderItemsList, CurrencyPipe],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderItemsList);
    fixture.componentRef.setInput('items', items);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the product name', () => {
    expect(fixture.nativeElement.textContent).toContain('Test Smartphone');
  });

  it('should display the product quantity', () => {
    expect(fixture.nativeElement.textContent).toContain('2 unidades');
  });

  it('should calculate the item total', () => {
    expect(fixture.nativeElement.textContent).toContain('$999.98');
  });

  it('should display the product image with its alternative text', () => {
    const image: HTMLImageElement = fixture.nativeElement.querySelector('img');

    expect(image.getAttribute('src')).toBe('https://example.com/smartphone.jpg');
    expect(image.getAttribute('alt')).toBe('Test Smartphone');
  });

  it('should render all supplied order items', () => {
    fixture.componentRef.setInput('items', [
      ...items,
      {
        product: {
          id: 2,
          title: 'Test Laptop',
          description: 'A laptop for testing.',
          category: 'laptops',
          price: 899,
          stock: 5,
          thumbnail: 'https://example.com/laptop.jpg',
        },
        quantity: 1,
      },
    ]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('li')).toHaveLength(2);
    expect(fixture.nativeElement.textContent).toContain('Test Laptop');
  });
});
