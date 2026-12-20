import { CurrencyPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs/operators';

import { OrderInvoiceService } from '../../services/order-invoice.service';
import { OrderService } from '../../services/order.service';

/**
 * Displays the full information of a selected order.
 * Provides access to the downloadable invoice.
 */
@Component({
  selector: 'app-order-detail-page',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './order-detail-page.html',
  styleUrl: './order-detail-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderDetailPage {
  /** Current route parameters. */
  private readonly route = inject(ActivatedRoute);

  /** Persistent order history service. */
  private readonly orderService = inject(OrderService);

  /** PDF invoice generation service. */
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

  /** Human-readable labels for simulated order statuses. */
  protected readonly statusLabels: Record<string, string> = {
    processing: 'En preparación',
    shipped: 'Enviado',
    delivered: 'Entregado',
  };

  /** Downloads the invoice associated with the displayed order. */
  protected downloadInvoice(): void {
    const order = this.order();

    if (order) {
      this.invoiceService.downloadInvoice(order);
    }
  }
}
