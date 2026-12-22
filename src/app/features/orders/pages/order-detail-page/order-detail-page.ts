import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs/operators';

import { OrderItemsList } from '../../components/order-items-list/order-items-list';
import { OrderShippingAddress } from '../../components/order-shipping-address/order-shipping-address';
import { OrderStatusBadge } from '../../components/order-status-badge/order-status-badge';
import { OrderSummary } from '../../components/order-summary/order-summary';
import { OrderInvoiceService } from '../../services/order-invoice.service';
import { OrderService } from '../../services/order.service';
import { getOrderStatusLabel } from '../../utils/order-status';
import { DatePipe } from '@angular/common';

/**
 * Displays the full information of a selected order.
 * Coordinates the order detail components and invoice download.
 */
@Component({
  selector: 'app-order-detail-page',
  imports: [
    RouterLink,
    OrderItemsList,
    OrderShippingAddress,
    OrderStatusBadge,
    OrderSummary,
    DatePipe,
  ],
  templateUrl: './order-detail-page.html',
  styleUrl: './order-detail-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly orderService = inject(OrderService);
  private readonly invoiceService = inject(OrderInvoiceService);

  /** Order identifier extracted reactively from the route. */
  private readonly orderId = toSignal(this.route.paramMap.pipe(map((params) => params.get('id'))), {
    initialValue: null,
  });

  /** Requested order, or null when the identifier does not exist. */
  protected readonly order = computed(() => {
    const id = this.orderId();

    return id ? (this.orderService.getOrderById(id) ?? null) : null;
  });

  /** Resolves the localized label for an order status. */
  protected readonly getStatusLabel = getOrderStatusLabel;

  /** Downloads the invoice associated with the displayed order. */
  protected downloadInvoice(): void {
    const order = this.order();

    if (order) {
      this.invoiceService.downloadInvoice(order);
    }
  }
}
