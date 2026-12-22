import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { OrderCard } from '../../components/order-card/order-card';
import { OrderHistoryFilters } from '../../components/order-history-filters/order-history-filters';
import type {
  OrderSortOption,
  OrderStatusFilter,
} from '../../components/order-history-filters/order-history-filters';
import { OrderHistorySummary } from '../../components/order-history-summary/order-history-summary';
import type { Order } from '../../models/order';
import { OrderService } from '../../services/order.service';
import { getOrderStatusLabel } from '../../utils/order-status';

const PAGE_SIZE = 6;

/**
 * Displays and manages the customer's order history.
 * Filtering, sorting and pagination are derived from the order signal.
 */
@Component({
  selector: 'app-orders-page',
  imports: [OrderCard, OrderHistoryFilters, OrderHistorySummary, RouterLink],
  templateUrl: './orders-page.html',
  styleUrl: './orders-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrdersPage {
  private readonly orderService = inject(OrderService);

  protected readonly orders = this.orderService.orders;

  protected readonly searchTerm = signal('');
  protected readonly selectedStatus = signal<OrderStatusFilter>('all');
  protected readonly sortOption = signal<OrderSortOption>('newest');
  protected readonly currentPage = signal(1);

  protected readonly getStatusLabel = getOrderStatusLabel;

  /** Total amount spent across all orders. */
  protected readonly totalSpent = computed(() =>
    this.orders().reduce((total, order) => total + order.total, 0),
  );

  /** Number of orders that have been delivered. */
  protected readonly deliveredOrders = computed(
    () => this.orders().filter((order) => order.status === 'delivered').length,
  );

  /** Applies search and status filters, then sorts the matching orders. */
  protected readonly filteredOrders = computed(() => {
    const search = this.normalize(this.searchTerm());
    const status = this.selectedStatus();

    const matchingOrders = this.orders().filter((order) => {
      const matchesStatus = status === 'all' || order.status === status;
      const matchesSearch = !search || this.matchesSearch(order, search);

      return matchesStatus && matchesSearch;
    });

    return this.sortOrders(matchingOrders, this.sortOption());
  });

  /** Number of pages available for the current result set. */
  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredOrders().length / PAGE_SIZE)),
  );

  /** Orders displayed on the current page. */
  protected readonly visibleOrders = computed(() => {
    const start = (this.currentPage() - 1) * PAGE_SIZE;

    return this.filteredOrders().slice(start, start + PAGE_SIZE);
  });

  /** First result number displayed on the current page. */
  protected readonly firstResult = computed(() =>
    this.filteredOrders().length === 0 ? 0 : (this.currentPage() - 1) * PAGE_SIZE + 1,
  );

  /** Last result number displayed on the current page. */
  protected readonly lastResult = computed(() =>
    Math.min(this.currentPage() * PAGE_SIZE, this.filteredOrders().length),
  );

  /** Whether the user has changed any filter from its default value. */
  protected readonly hasActiveFilters = computed(
    () =>
      this.searchTerm().trim().length > 0 ||
      this.selectedStatus() !== 'all' ||
      this.sortOption() !== 'newest',
  );

  protected updateSearch(value: string): void {
    this.searchTerm.set(value);
    this.currentPage.set(1);
  }

  protected updateStatus(status: OrderStatusFilter): void {
    this.selectedStatus.set(status);
    this.currentPage.set(1);
  }

  protected updateSort(option: OrderSortOption): void {
    this.sortOption.set(option);
    this.currentPage.set(1);
  }

  protected resetFilters(): void {
    this.searchTerm.set('');
    this.selectedStatus.set('all');
    this.sortOption.set('newest');
    this.currentPage.set(1);
  }

  protected previousPage(): void {
    this.currentPage.update((page) => Math.max(1, page - 1));
  }

  protected nextPage(): void {
    this.currentPage.update((page) => Math.min(this.totalPages(), page + 1));
  }

  private matchesSearch(order: Order, search: string): boolean {
    const searchableValues = [
      order.id,
      order.address.fullName,
      order.address.city,
      order.address.province,
      ...order.items.map((item) => item.product.title),
    ];

    return searchableValues.some((value) => this.normalize(value).includes(search));
  }

  private normalize(value: string): string {
    return value
      .trim()
      .toLocaleLowerCase('es')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  private sortOrders(orders: Order[], option: OrderSortOption): Order[] {
    return [...orders].sort((first, second) => {
      switch (option) {
        case 'oldest':
          return Date.parse(first.createdAt) - Date.parse(second.createdAt);

        case 'total-desc':
          return second.total - first.total;

        case 'total-asc':
          return first.total - second.total;

        case 'newest':
        default:
          return Date.parse(second.createdAt) - Date.parse(first.createdAt);
      }
    });
  }
}
