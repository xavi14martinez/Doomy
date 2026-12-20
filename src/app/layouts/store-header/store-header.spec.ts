import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CartService } from '../../features/cart/services/cart.service';
import type { Product } from '../../features/products/models/product';
import { StoreHeader } from './store-header';

describe('StoreHeader', () => {
  let fixture: ComponentFixture<StoreHeader>;
  let cartService: CartService;

  /** Creates a product fixture for cart-related tests. */
  function createProduct(): Product {
    return {
      id: 1,
      title: 'Test Product',
      description: 'A product used in unit tests.',
      category: 'beauty',
      price: 19.99,
      stock: 10,
      thumbnail: 'https://example.com/product.jpg',
    };
  }

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [StoreHeader],
      providers: [provideRouter([])],
    }).compileComponents();

    cartService = TestBed.inject(CartService);
    fixture = TestBed.createComponent(StoreHeader);
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the Doomy brand', () => {
    expect(fixture.nativeElement.textContent).toContain('doomy');
  });

  it('should not display the old generic home and catalogue navigation', () => {
    expect(fixture.nativeElement.querySelector('.store-header__navigation')).toBeNull();
  });

  it('should display the marketplace category links', () => {
    const categories = fixture.nativeElement.querySelectorAll('.store-header__category');

    expect(categories.length).toBe(9);
    expect(fixture.nativeElement.textContent).toContain('Belleza');
    expect(fixture.nativeElement.textContent).toContain('Hogar');
    expect(fixture.nativeElement.textContent).toContain('Tecnología');
  });

  it('should link category navigation to the catalogue with a category parameter', () => {
    const categoryLink: HTMLAnchorElement =
      fixture.nativeElement.querySelector('.store-header__category');

    expect(categoryLink.getAttribute('href')).toContain('/catalog');
    expect(categoryLink.getAttribute('href')).toContain('category=beauty');
  });

  it('should provide a cart link', () => {
    const cartLink: HTMLAnchorElement = fixture.nativeElement.querySelector('.store-header__cart');

    expect(cartLink.getAttribute('href')).toBe('/cart');
  });

  it('should display the cart item count when the cart is not empty', () => {
    cartService.addItem(createProduct(), 2);
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('.store-header__cart-count').textContent.trim(),
    ).toBe('2');
  });

  it('should hide the cart item count when the cart is empty', () => {
    expect(fixture.nativeElement.querySelector('.store-header__cart-count')).toBeNull();
  });

  it('should open the simulated account sidebar', () => {
    const accountButton: HTMLButtonElement =
      fixture.nativeElement.querySelector('.store-header__account');

    accountButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.account-sidebar')).not.toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Alex Morgan');
  });

  it('should display the account navigation options', () => {
    fixture.nativeElement.querySelector('.store-header__account').click();
    fixture.detectChanges();

    const links = fixture.nativeElement.querySelectorAll('.account-sidebar__navigation a');

    expect(links.length).toBe(3);
    expect(fixture.nativeElement.textContent).toContain('Mis pedidos');
    expect(fixture.nativeElement.textContent).toContain('Configuración');
  });

  it('should close the account sidebar using its close button', () => {
    fixture.nativeElement.querySelector('.store-header__account').click();
    fixture.detectChanges();

    fixture.nativeElement.querySelector('.account-sidebar__close').click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.account-sidebar')).toBeNull();
  });

  it('should not render a global search form', () => {
    expect(fixture.nativeElement.querySelector('.store-header__search')).toBeNull();
  });
});
