import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AddressFields } from '../../../../shared/components/address-fields/address-fields';
import type { ShippingAddress } from '../../../../shared/models/shipping-address';

/**
 * Collects and validates the customer's delivery address.
 * Emits the address only when the form is valid.
 */
@Component({
  selector: 'app-checkout-address-form',
  imports: [FormsModule, AddressFields],
  templateUrl: './checkout-address-form.html',
  styleUrl: './checkout-address-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutAddressForm {
  /** Delivery address edited by the customer. */
  @Input({ required: true }) address!: ShippingAddress;

  /** Emitted when the customer submits a valid delivery address. */
  @Output() addressSubmit = new EventEmitter<ShippingAddress>();

  /**
   * Emits the address after Angular has validated all required fields.
   *
   * @param formValid Whether the address form is valid.
   */
  protected submitAddress(formValid: boolean | null): void {
    if (formValid !== true) {
      return;
    }

    this.addressSubmit.emit({ ...this.address });
  }
}
