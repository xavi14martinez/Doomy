import { CurrencyPipe } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderHistorySummary } from './order-history-summary';

describe('OrderHistorySummary', () => {
  let fixture: ComponentFixture<OrderHistorySummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderHistorySummary, CurrencyPipe],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderHistorySummary);
    fixture.componentRef.setInput('totalOrders', 8);
    fixture.componentRef.setInput('totalSpent', 1250);
    fixture.componentRef.setInput('deliveredOrders', 5);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the total number of orders', () => {
    expect(fixture.nativeElement.textContent).toContain('8');
    expect(fixture.nativeElement.textContent).toContain('Pedidos realizados');
  });

  it('should display the accumulated amount', () => {
    expect(fixture.nativeElement.textContent).toContain('$1,250.00');
  });

  it('should display the number of delivered orders', () => {
    expect(fixture.nativeElement.textContent).toContain('5');
    expect(fixture.nativeElement.textContent).toContain('Pedidos entregados');
  });

  it('should update when its inputs change', () => {
    fixture.componentRef.setInput('totalOrders', 12);
    fixture.componentRef.setInput('deliveredOrders', 9);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('12');
    expect(fixture.nativeElement.textContent).toContain('9');
  });
});
