import { Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, NgForm } from '@angular/forms';

import type { ShippingAddress } from '../../../features/orders/models/order';
import { AddressFields } from './address-fields';

@Component({
  standalone: true,
  imports: [FormsModule, AddressFields],
  template: `
    <form #addressForm="ngForm">
      <app-address-fields [address]="address" [variant]="variant" [namePrefix]="namePrefix" />
    </form>
  `,
})
class TestHostComponent {
  @ViewChild('addressForm') addressForm!: NgForm;

  address: ShippingAddress = {
    fullName: '',
    street: '',
    city: '',
    postalCode: '',
    province: '',
    phone: '',
  };

  variant: 'profile' | 'checkout' = 'checkout';
  namePrefix = '';
}

describe('AddressFields', () => {
  let fixture: ComponentFixture<TestHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();

    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('should render all six address fields', () => {
    const inputs: NodeListOf<HTMLInputElement> = fixture.nativeElement.querySelectorAll('input');

    expect(inputs).toHaveLength(6);
  });

  it('should register its controls in the parent form', () => {
    expect(fixture.componentInstance.addressForm.invalid).toBe(true);

    const values: Record<string, string> = {
      fullName: 'Alex Morgan',
      street: '123 Demo Street',
      city: 'Barcelona',
      postalCode: '08001',
      province: 'Barcelona',
      phone: '600123456',
    };

    for (const [name, value] of Object.entries(values)) {
      const input: HTMLInputElement = fixture.nativeElement.querySelector(`[name="${name}"]`);

      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }

    fixture.detectChanges();

    expect(fixture.componentInstance.addressForm.valid).toBe(true);
  });

  it('should preserve prefixed control names in the profile variant', () => {
    fixture.destroy();

    fixture = TestBed.createComponent(TestHostComponent);

    fixture.componentInstance.variant = 'profile';
    fixture.componentInstance.namePrefix = 'address';

    fixture.detectChanges();

    const inputs: NodeListOf<HTMLInputElement> = fixture.nativeElement.querySelectorAll('input');

    expect(inputs).toHaveLength(6);

    expect(fixture.nativeElement.querySelector('[name="addressFullName"]')).toBeTruthy();

    expect(fixture.nativeElement.querySelector('[name="addressPhone"]')).toBeTruthy();
  });

  it('should update the supplied address object when a field changes', () => {
    const cityInput: HTMLInputElement = fixture.nativeElement.querySelector('[name="city"]');

    cityInput.value = 'Badalona';
    cityInput.dispatchEvent(new Event('input', { bubbles: true }));

    expect(fixture.componentInstance.address.city).toBe('Badalona');
  });
});
