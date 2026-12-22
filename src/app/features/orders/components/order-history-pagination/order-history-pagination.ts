import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/** Provides pagination controls for the order history. */
@Component({
  selector: 'app-order-history-pagination',
  templateUrl: './order-history-pagination.html',
  styleUrl: './order-history-pagination.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderHistoryPagination {
  readonly currentPage = input.required<number>();
  readonly totalPages = input.required<number>();

  readonly previous = output<void>();
  readonly next = output<void>();
}
