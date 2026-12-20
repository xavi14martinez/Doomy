import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import type { Product } from '../../../products/models/product';
import { OrderService } from '../../../orders/services/order.service';
import { CartService } from '../../services/cart.service';
import { CheckoutPage } from './checkout-page';

describe('CheckoutPage', () => {
  let fixture: ComponentFixture<CheckoutPage>;
  let cartService: CartService;
  let orderService: OrderService;

  /** Creates a product fixture for checkout tests. */
  function createProduct(overrides: Partial<Product> = {}): Product {
    return {
      id: 1,
      title: 'Test Smartphone',
      description: 'A smartphone for testing purposes.',
      category: 'smartphones',
      price: 499.99,
      stock: 10,
      thumbnail: 'https://example.com/smartphone.jpg',
      ...overrides,
    };
  }

  /** Fills the delivery form with valid test information. */
  function fillValidAddress(): void {
    fixture.componentInstance['address'] = {
      fullName: 'Alex Morgan',
      street: '123 Demo Street',
      city: 'Barcelona',
      postalCode: '08001',
      province: 'Barcelona',
      phone: '600123456',
    };

    fixture.detectChanges();
  }

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [CheckoutPage],
      providers: [provideRouter([])],
    }).compileComponents();

    cartService = TestBed.inject(CartService);
    orderService = TestBed.inject(OrderService);

    fixture = TestBed.createComponent(CheckoutPage);
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the empty cart state when there are no items', () => {
    expect(fixture.nativeElement.querySelector('app-cart-empty-state')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('form')).toBeNull();
  });

  it('should display the delivery form when the cart contains products', async () => {
    cartService.addItem(createProduct());
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('form')).not.toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Dirección de envío');
  });

  it('should display the cart summary', async () => {
    cartService.addItem(createProduct());
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Resumen de tu compra');
    expect(fixture.nativeElement.textContent).toContain('Test Smartphone');
  });

  it('should disable order confirmation while the form is invalid', async () => {
    cartService.addItem(createProduct());
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const form: HTMLFormElement = fixture.nativeElement.querySelector('form');
    const submitButton: HTMLButtonElement =
      fixture.nativeElement.querySelector('.checkout__submit');

    expect(form).not.toBeNull();
    expect(form.classList).toContain('ng-invalid');
    expect(submitButton.disabled).toBe(true);
  });

  it('should create an order and clear the cart after valid submission', () => {
    cartService.addItem(createProduct(), 2);
    fillValidAddress();

    fixture.componentInstance['placeOrder']();

    expect(orderService.orders()).toHaveLength(1);
    expect(orderService.orders()[0].items[0].quantity).toBe(2);
    expect(orderService.orders()[0].address.fullName).toBe('Alex Morgan');
    expect(cartService.items()).toEqual([]);
  });

  it('should display the order confirmation after a successful checkout', () => {
    cartService.addItem(createProduct());
    fillValidAddress();

    fixture.componentInstance['placeOrder']();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('¡Gracias por tu pedido!');
    expect(fixture.nativeElement.textContent).toContain(orderService.orders()[0].id);
    expect(fixture.nativeElement.querySelector('.checkout__success')).not.toBeNull();
  });

  it('should not create an order when the cart is empty', () => {
    fillValidAddress();

    fixture.componentInstance['placeOrder']();

    expect(orderService.orders()).toEqual([]);
    expect(cartService.items()).toEqual([]);
  });
});
