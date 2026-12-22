import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { CartItem } from '../../../cart/models/cart-item';

/** Displays the products included in an order. */
@Component({
  selector: 'app-order-items-list',
  imports: [CurrencyPipe],
  templateUrl: './order-items-list.html',
  styleUrl: './order-items-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderItemsList {
  readonly items = input.required<CartItem[]>();
}
