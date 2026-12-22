import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import type { Order } from '../../../orders/models/order';
import { CheckoutConfirmation } from './checkout-confirmation';

describe('CheckoutConfirmation', () => {
  let fixture: ComponentFixture<CheckoutConfirmation>;

  const order: Order = {
    id: 'DMY-TEST-001',
    createdAt: '2026-12-20T10:30:00.000Z',
    status: 'processing',
    items: [],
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
      imports: [CheckoutConfirmation],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CheckoutConfirmation);
    fixture.componentRef.setInput('order', order);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the order confirmation title', () => {
    expect(fixture.nativeElement.textContent).toContain('¡Gracias por tu pedido!');
  });

  it('should display the order identifier', () => {
    expect(fixture.nativeElement.textContent).toContain('DMY-TEST-001');
  });

  it('should display the order total', () => {
    expect(fixture.nativeElement.textContent).toContain('$999.98');
  });

  it('should provide a link to continue shopping', () => {
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector(
      '.checkout-confirmation__link',
    );

    expect(link).not.toBeNull();
    expect(link.getAttribute('href')).toBe('/catalog');
  });

  it('should receive the order through its input', () => {
    expect(fixture.componentInstance.order()).toEqual(order);
  });
});
