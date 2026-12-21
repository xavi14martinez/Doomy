import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { CartItem } from '../../models/cart-item';

/**
 * Displays the products and totals included in the checkout.
 * It does not modify the cart or create orders.
 */
@Component({
  selector: 'app-checkout-order-summary',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './checkout-order-summary.html',
  styleUrl: './checkout-order-summary.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutOrderSummary {
  /** Products and quantities currently being purchased. */
  readonly items = input.required<CartItem[]>();

  /** Total price of all products before shipping. */
  readonly subtotal = input.required<number>();
}
