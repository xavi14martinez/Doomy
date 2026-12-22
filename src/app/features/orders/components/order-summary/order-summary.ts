import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/** Displays order amounts and exposes the invoice download action. */
@Component({
  selector: 'app-order-summary',
  imports: [CurrencyPipe],
  templateUrl: './order-summary.html',
  styleUrl: './order-summary.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderSummary {
  readonly subtotal = input.required<number>();
  readonly shipping = input.required<number>();
  readonly total = input.required<number>();

  readonly invoiceRequested = output<void>();

  protected requestInvoice(): void {
    this.invoiceRequested.emit();
  }
}
