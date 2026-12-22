import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { ShippingAddress } from '../../../../shared/models/shipping-address';

/** Displays the delivery address associated with an order. */
@Component({
  selector: 'app-order-shipping-address',
  templateUrl: './order-shipping-address.html',
  styleUrl: './order-shipping-address.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderShippingAddress {
  readonly address = input.required<ShippingAddress>();
}
