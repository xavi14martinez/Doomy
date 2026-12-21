import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import type { Product } from '../../../products/models/product';
import type { Order } from '../../models/order';
import { OrderCard } from './order-card';

describe('OrderCard', () => {
  let fixture: ComponentFixture<OrderCard>;

  const order: Order = {
    id: 'DMY-TEST-001',
    createdAt: '2026-12-20T10:30:00.000Z',
    status: 'processing',
    items: [
      {
        product: {
          id: 1,
          title: 'Test Smartphone',
          description: 'A smartphone for testing purposes.',
          category: 'smartphones',
          price: 499.99,
          stock: 10,
          thumbnail: 'https://example.com/smartphone.jpg',
        } satisfies Product,
        quantity: 2,
      },
    ],
    address: {
      fullName: 'Alex Morgan',
      street: '123 Demo Street',
      city: 'Barcelona',
      postalCode: '08001',
      province: 'Barcelona',
      phone: '600123456',
    },
    subtotal: 999.98,
    shipping: 0,
    total: 999.98,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderCard);
    fixture.componentRef.setInput('order', order);
    fixture.componentRef.setInput('statusLabel', 'En preparación');
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the order identifier and status', () => {
    const content = fixture.nativeElement.textContent;

    expect(content).toContain('DMY-TEST-001');
    expect(content).toContain('En preparación');
  });

  it('should display the order date and total', () => {
    const content = fixture.nativeElement.textContent;

    expect(content).toContain('20/12/2026');
    expect(content).toContain('$999.98');
  });

  it('should display the products and their quantities', () => {
    const content = fixture.nativeElement.textContent;

    expect(content).toContain('Test Smartphone');
    expect(content).toContain('Cantidad: 2');
  });

  it('should display the shipping location', () => {
    expect(fixture.nativeElement.textContent).toContain('Barcelona, Barcelona');
  });

  it('should link to the corresponding order detail page', () => {
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('.order-card__footer a');

    expect(link.getAttribute('href')).toBe('/orders/DMY-TEST-001');
  });
});
