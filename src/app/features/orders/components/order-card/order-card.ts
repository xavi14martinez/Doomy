import { CurrencyPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Order } from '../../models/order';

/**
 * Displays a single order in the customer's order history.
 * Order data is read-only; navigation is handled through the detail link.
 */
@Component({
  selector: 'app-order-card',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './order-card.html',
  styleUrl: './order-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderCard {
  /** Order displayed by this card. */
  readonly order = input.required<Order>();

  /** Localized status label prepared by the parent page. */
  readonly statusLabel = input.required<string>();
}
