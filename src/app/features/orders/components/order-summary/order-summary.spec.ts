import { CurrencyPipe } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { OrderSummary } from './order-summary';

describe('OrderSummary', () => {
  let fixture: ComponentFixture<OrderSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderSummary, CurrencyPipe],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderSummary);
    fixture.componentRef.setInput('subtotal', 999.98);
    fixture.componentRef.setInput('shipping', 0);
    fixture.componentRef.setInput('total', 999.98);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the order subtotal', () => {
    expect(fixture.nativeElement.textContent).toContain('$999.98');
  });

  it('should display free shipping when the shipping cost is zero', () => {
    expect(fixture.nativeElement.textContent).toContain('Gratis');
  });

  it('should display a shipping amount when shipping is not free', () => {
    fixture.componentRef.setInput('shipping', 9.99);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('$9.99');
  });

  it('should display the total paid', () => {
    expect(fixture.nativeElement.textContent).toContain('Total pagado');
  });

  it('should emit an event when the invoice button is clicked', () => {
    const invoiceRequested = vi.fn();

    fixture.componentInstance.invoiceRequested.subscribe(invoiceRequested);

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    button.click();

    expect(invoiceRequested).toHaveBeenCalledOnce();
  });
});
