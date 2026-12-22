import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import type { OrderStatus } from '../../models/order';

export type OrderStatusFilter = 'all' | OrderStatus;
export type OrderSortOption = 'newest' | 'oldest' | 'total-desc' | 'total-asc';

/** Provides search, status and sorting controls for the order history. */
@Component({
  selector: 'app-order-history-filters',
  templateUrl: './order-history-filters.html',
  styleUrl: './order-history-filters.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderHistoryFilters {
  readonly searchTerm = input('');
  readonly selectedStatus = input<OrderStatusFilter>('all');
  readonly sortOption = input<OrderSortOption>('newest');

  readonly searchChange = output<string>();
  readonly statusChange = output<OrderStatusFilter>();
  readonly sortChange = output<OrderSortOption>();
  readonly clearFilters = output<void>();

  protected readonly hasActiveFilters = computed(
    () =>
      this.searchTerm().trim().length > 0 ||
      this.selectedStatus() !== 'all' ||
      this.sortOption() !== 'newest',
  );

  protected onSearchInput(event: Event): void {
    this.searchChange.emit((event.target as HTMLInputElement).value);
  }

  protected onStatusChange(event: Event): void {
    this.statusChange.emit((event.target as HTMLSelectElement).value as OrderStatusFilter);
  }

  protected onSortChange(event: Event): void {
    this.sortChange.emit((event.target as HTMLSelectElement).value as OrderSortOption);
  }

  protected resetFilters(): void {
    this.clearFilters.emit();
  }
}
