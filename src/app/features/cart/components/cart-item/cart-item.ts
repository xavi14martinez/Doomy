import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { CartItem } from '../../models/cart-item';

/**
 * Displays a single shopping cart item and emits quantity or removal actions.
 * The parent component remains responsible for updating the cart state.
 */
@Component({
  selector: 'app-cart-item',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart-item.html',
  styleUrl: './cart-item.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartItemComponent {
  /** Cart item displayed by this component. */
  readonly item = input.required<CartItem>();

  /** Emits when the customer requests a quantity decrease. */
  readonly decrease = output<CartItem>();

  /** Emits when the customer requests a quantity increase. */
  readonly increase = output<CartItem>();

  /** Emits the product identifier when the customer removes the item. */
  readonly remove = output<number>();
}
