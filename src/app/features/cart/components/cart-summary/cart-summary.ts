import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Displays the cart totals and a navigation link back to the catalogue.
 * Shipping is free in this demonstration marketplace.
 */
@Component({
  selector: 'app-cart-summary',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart-summary.html',
  styleUrl: './cart-summary.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartSummary {
  /** Subtotal of all products currently in the cart. */
  readonly subtotal = input.required<number>();

  /** Total number of individual units currently in the cart. */
  readonly itemCount = input.required<number>();
}
