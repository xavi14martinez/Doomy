import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CartButton } from './cart-button';

describe('CartButton', () => {
  let fixture: ComponentFixture<CartButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartButton],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CartButton);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should navigate to the shopping cart', () => {
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('.store-header__cart');

    expect(link.getAttribute('href')).toBe('/cart');
  });

  it('should hide the counter when the cart is empty', () => {
    expect(fixture.nativeElement.querySelector('.store-header__cart-count')).toBeNull();
  });

  it('should display the current cart item count', () => {
    fixture.componentRef.setInput('itemCount', 3);
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('.store-header__cart-count').textContent.trim(),
    ).toBe('3');
  });

  it('should hide the counter when the item count is zero', () => {
    fixture.componentRef.setInput('itemCount', 0);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.store-header__cart-count')).toBeNull();
  });
});
