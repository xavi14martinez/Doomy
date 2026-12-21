import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CartEmptyState } from './cart-empty-state';

describe('CartEmptyState', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartEmptyState],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(CartEmptyState);
    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the empty cart message', () => {
    const fixture = TestBed.createComponent(CartEmptyState);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Tu carrito está vacío');
    expect(fixture.nativeElement.textContent).toContain(
      'Cuando añadas productos, aparecerán aquí.',
    );
  });

  it('should display the cart icon', () => {
    const fixture = TestBed.createComponent(CartEmptyState);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.cart-empty-state__icon')).not.toBeNull();
  });

  it('should provide a link to the catalogue', () => {
    const fixture = TestBed.createComponent(CartEmptyState);
    fixture.detectChanges();

    const link: HTMLAnchorElement = fixture.nativeElement.querySelector(
      '.cart-empty-state__catalogue-link',
    );

    expect(link).not.toBeNull();
    expect(link.getAttribute('href')).toBe('/catalog');
    expect(link.textContent.trim()).toBe('Explorar productos');
  });

  it('should expose the empty state as a status message', () => {
    const fixture = TestBed.createComponent(CartEmptyState);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[role="status"]')).not.toBeNull();
  });
});
