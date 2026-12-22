import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Order } from '../../../orders/models/order';

/**
 * Displays the confirmation of a successfully created order.
 * It only presents order information and does not modify cart or order state.
 */
@Component({
  selector: 'app-checkout-confirmation',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './checkout-confirmation.html',
  styleUrl: './checkout-confirmation.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutConfirmation {
  /** Order successfully created during checkout. */
  readonly order = input.required<Order>();
}
