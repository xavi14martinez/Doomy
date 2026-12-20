import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { OrderCard } from '../../components/order-card/order-card';
import { OrderService } from '../../services/order.service';

/**
 * Displays the customer's order history.
 * The page handles the collection and empty state while OrderCard
 * is responsible for presenting each individual order.
 */
@Component({
  selector: 'app-orders-page',
  imports: [OrderCard, RouterLink],
  templateUrl: './orders-page.html',
  styleUrl: './orders-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrdersPage {
  /** Shared order history and persistence service. */
  private readonly orderService = inject(OrderService);

  /** Orders are exposed as a reactive read-only signal. */
  protected readonly orders = this.orderService.orders;

  /** Human-readable labels for simulated order statuses. */
  protected readonly statusLabels: Record<string, string> = {
    processing: 'En preparación',
    shipped: 'Enviado',
    delivered: 'Entregado',
  };
}
