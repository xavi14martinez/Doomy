import { ComponentFixture, TestBed } from '@angular/core/testing';

import type { ShippingAddress } from '../../../../shared/models/shipping-address';
import { OrderShippingAddress } from './order-shipping-address';

describe('OrderShippingAddress', () => {
  let fixture: ComponentFixture<OrderShippingAddress>;

  const address: ShippingAddress = {
    fullName: 'Alex Morgan',
    street: '123 Demo Street',
    city: 'Barcelona',
    postalCode: '08001',
    province: 'Barcelona',
    phone: '600123456',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderShippingAddress],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderShippingAddress);
    fixture.componentRef.setInput('address', address);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the recipient name', () => {
    expect(fixture.nativeElement.textContent).toContain('Alex Morgan');
  });

  it('should display the complete delivery address', () => {
    const content = fixture.nativeElement.textContent;

    expect(content).toContain('123 Demo Street');
    expect(content).toContain('08001 Barcelona');
    expect(content).toContain('Barcelona');
  });

  it('should display the contact phone number', () => {
    expect(fixture.nativeElement.textContent).toContain('600123456');
  });

  it('should use an address element for semantic markup', () => {
    expect(fixture.nativeElement.querySelector('address')).not.toBeNull();
  });
});
