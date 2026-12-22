import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { OrderStatus } from '../../models/order';

/** Displays the visual status of an order. */
@Component({
  selector: 'app-order-status-badge',
  templateUrl: './order-status-badge.html',
  styleUrl: './order-status-badge.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderStatusBadge {
  readonly status = input.required<OrderStatus>();
  readonly label = input.required<string>();
}
