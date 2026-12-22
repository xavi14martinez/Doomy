import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Displays aggregated purchase statistics. */
@Component({
  selector: 'app-order-history-summary',
  imports: [CurrencyPipe],
  templateUrl: './order-history-summary.html',
  styleUrl: './order-history-summary.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderHistorySummary {
  readonly totalOrders = input.required<number>();
  readonly totalSpent = input.required<number>();
  readonly deliveredOrders = input.required<number>();
}
