import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CartSummary } from './cart-summary';

describe('CartSummary', () => {
  let fixture: ComponentFixture<CartSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartSummary],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CartSummary);
    fixture.componentRef.setInput('subtotal', 149.99);
    fixture.componentRef.setInput('itemCount', 2);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the number of items', () => {
    expect(fixture.nativeElement.textContent).toContain('2 artículos');
  });

  it('should display the subtotal and estimated total', () => {
    expect(fixture.nativeElement.querySelector('.cart-summary__subtotal').textContent).toContain(
      '149.99',
    );
    expect(fixture.nativeElement.querySelector('.cart-summary__total').textContent).toContain(
      '149.99',
    );
  });

  it('should display free shipping', () => {
    expect(fixture.nativeElement.textContent).toContain('Gratis');
  });

  it('should provide a link to the checkout page', () => {
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('.cart-summary__checkout');

    expect(link).not.toBeNull();
    expect(link.getAttribute('href')).toBe('/checkout');
    expect(link.textContent).toContain('Finalizar compra');
  });

  it('should provide a link back to the catalogue', () => {
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('.cart-summary__continue');

    expect(link).not.toBeNull();
    expect(link.getAttribute('href')).toBe('/catalog');
  });
});
