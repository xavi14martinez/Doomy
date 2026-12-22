import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderStatusBadge } from './order-status-badge';

describe('OrderStatusBadge', () => {
  let fixture: ComponentFixture<OrderStatusBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderStatusBadge],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderStatusBadge);
    fixture.componentRef.setInput('status', 'processing');
    fixture.componentRef.setInput('label', 'En preparación');
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the supplied status label', () => {
    expect(fixture.nativeElement.textContent.trim()).toBe('En preparación');
  });

  it('should apply the processing status class', () => {
    expect(fixture.nativeElement.querySelector('.order-status-badge--processing')).not.toBeNull();
  });

  it('should apply the shipped status class', () => {
    fixture.componentRef.setInput('status', 'shipped');
    fixture.componentRef.setInput('label', 'Enviado');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.order-status-badge--shipped')).not.toBeNull();
    expect(fixture.nativeElement.textContent.trim()).toBe('Enviado');
  });

  it('should apply the delivered status class', () => {
    fixture.componentRef.setInput('status', 'delivered');
    fixture.componentRef.setInput('label', 'Entregado');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.order-status-badge--delivered')).not.toBeNull();
  });
});
