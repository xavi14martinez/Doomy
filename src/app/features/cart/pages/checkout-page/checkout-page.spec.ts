import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ProfileService } from '../../../account/services/profile.service';
import type { Product } from '../../../products/models/product';
import { OrderService } from '../../../orders/services/order.service';
import { CartService } from '../../services/cart.service';
import { CheckoutPage } from './checkout-page';

describe('CheckoutPage', () => {
  let fixture: ComponentFixture<CheckoutPage>;
  let cartService: CartService;
  let orderService: OrderService;
  let profileService: ProfileService;

  const validAddress = {
    fullName: 'Alex Morgan',
    street: '123 Demo Street',
    city: 'Barcelona',
    postalCode: '08001',
    province: 'Barcelona',
    phone: '600123456',
  };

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

  /** Updates a delivery field through the rendered form. */
  async function setAddressField(name: string, value: string): Promise<void> {
    const input: HTMLInputElement = fixture.nativeElement.querySelector(
      `app-checkout-address-form [name="${name}"]`,
    );

    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('blur'));

    await fixture.whenStable();
    fixture.detectChanges();
  }

  /** Fills the child address form with valid delivery information. */
  async function fillValidAddress(): Promise<void> {
    for (const [name, value] of Object.entries(validAddress)) {
      await setAddressField(name, value);
    }
  }

  /** Submits the rendered checkout form. */
  async function submitCheckout(): Promise<void> {
    const submitButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      'app-checkout-address-form .checkout__submit',
    );

    submitButton.click();

    await fixture.whenStable();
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
    profileService = TestBed.inject(ProfileService);

    fixture = TestBed.createComponent(CheckoutPage);
    fixture.detectChanges();
    await fixture.whenStable();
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

    expect(fixture.nativeElement.querySelector('app-checkout-address-form')).toBeNull();
  });

  it('should display the delivery form when the cart contains products', async () => {
    cartService.addItem(createProduct());

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-checkout-address-form')).not.toBeNull();

    expect(fixture.nativeElement.textContent).toContain('Dirección de envío');
  });

  it('should prefill the delivery form with the saved customer profile', async () => {
    cartService.addItem(createProduct());

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const profile = profileService.profile();

    const expectedAddress = {
      fullName: `${profile.firstName} ${profile.lastName}`.trim(),
      street: profile.address.street,
      city: profile.address.city,
      postalCode: profile.address.postalCode,
      province: profile.address.province,
      phone: profile.phone || profile.address.phone,
    };

    for (const [name, value] of Object.entries(expectedAddress)) {
      const input: HTMLInputElement = fixture.nativeElement.querySelector(
        `app-checkout-address-form [name="${name}"]`,
      );

      expect(input.value).toBe(value);
    }
  });

  it('should display the cart summary', async () => {
    cartService.addItem(createProduct());

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Resumen de tu compra');

    expect(fixture.nativeElement.textContent).toContain('Test Smartphone');
  });

  it('should create an order and clear the cart after valid form submission', async () => {
    cartService.addItem(createProduct(), 2);

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    await fillValidAddress();
    await submitCheckout();

    expect(orderService.orders()).toHaveLength(1);
    expect(orderService.orders()[0].items[0].quantity).toBe(2);
    expect(orderService.orders()[0].address.fullName).toBe('Alex Morgan');
    expect(cartService.items()).toEqual([]);
  });

  it('should not modify the saved profile when the checkout address is edited', async () => {
    cartService.addItem(createProduct());

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const originalProfile = structuredClone(profileService.profile());

    await setAddressField('street', '456 Different Street');

    expect(profileService.profile()).toEqual(originalProfile);
    expect(profileService.profile().address.street).not.toBe('456 Different Street');
  });

  it('should display the order confirmation component after a successful checkout', async () => {
    cartService.addItem(createProduct());

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    await fillValidAddress();
    await submitCheckout();

    const confirmation = fixture.nativeElement.querySelector('app-checkout-confirmation');

    expect(confirmation).not.toBeNull();
    expect(confirmation.textContent).toContain('¡Gracias por tu pedido!');
    expect(confirmation.textContent).toContain(orderService.orders()[0].id);
  });

  it('should not create an order when the cart is empty', () => {
    expect(orderService.orders()).toEqual([]);
    expect(cartService.items()).toEqual([]);
  });
});
