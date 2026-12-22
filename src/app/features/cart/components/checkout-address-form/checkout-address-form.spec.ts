import { ComponentFixture, TestBed } from '@angular/core/testing';

import type { ShippingAddress } from '../../../../shared/models/shipping-address';
import { CheckoutAddressForm } from './checkout-address-form';

describe('CheckoutAddressForm', () => {
  let fixture: ComponentFixture<CheckoutAddressForm>;
  let emittedAddress: ShippingAddress | undefined;

  const emptyAddress: ShippingAddress = {
    fullName: '',
    street: '',
    city: '',
    postalCode: '',
    province: '',
    phone: '',
  };

  const validAddress: ShippingAddress = {
    fullName: 'Alex Morgan',
    street: '123 Demo Street',
    city: 'Barcelona',
    postalCode: '08001',
    province: 'Barcelona',
    phone: '600123456',
  };

  /** Updates a form field and waits for Angular forms validation. */
  async function setField(name: string, value: string): Promise<void> {
    const input: HTMLInputElement = fixture.nativeElement.querySelector(`[name="${name}"]`);

    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('blur'));

    await fixture.whenStable();
    fixture.detectChanges();
  }

  /** Fills every delivery field with valid information. */
  async function fillValidAddress(): Promise<void> {
    for (const [name, value] of Object.entries(validAddress)) {
      await setField(name, value);
    }
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutAddressForm],
    }).compileComponents();

    fixture = TestBed.createComponent(CheckoutAddressForm);
    fixture.componentRef.setInput('address', { ...emptyAddress });

    emittedAddress = undefined;

    fixture.componentInstance.addressSubmit.subscribe((address) => {
      emittedAddress = address;
    });

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all delivery address fields', () => {
    const inputs = fixture.nativeElement.querySelectorAll('input');

    expect(inputs).toHaveLength(6);
    expect(fixture.nativeElement.textContent).toContain('Dirección de envío');
  });

  it('should disable submission while the address is invalid', () => {
    const submitButton: HTMLButtonElement =
      fixture.nativeElement.querySelector('.checkout__submit');

    expect(submitButton.disabled).toBe(true);
  });

  it('should enable submission after entering a valid address', async () => {
    await fillValidAddress();

    const submitButton: HTMLButtonElement =
      fixture.nativeElement.querySelector('.checkout__submit');

    expect(submitButton.disabled).toBe(false);
  });

  it('should emit the address after a valid form submission', async () => {
    await fillValidAddress();

    const submitButton: HTMLButtonElement =
      fixture.nativeElement.querySelector('.checkout__submit');

    submitButton.click();

    await fixture.whenStable();
    fixture.detectChanges();

    expect(emittedAddress).toEqual(validAddress);
  });

  it('should not emit an address when the postal code is invalid', async () => {
    await fillValidAddress();
    await setField('postalCode', '123');

    const form: HTMLFormElement = fixture.nativeElement.querySelector('form');

    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    await fixture.whenStable();
    fixture.detectChanges();

    expect(emittedAddress).toBeUndefined();
  });

  it('should not emit an address when required fields are empty', async () => {
    const form: HTMLFormElement = fixture.nativeElement.querySelector('form');

    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    await fixture.whenStable();
    fixture.detectChanges();

    expect(emittedAddress).toBeUndefined();
  });
});
