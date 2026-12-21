import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { CartEmptyState } from '../../components/cart-empty-state/cart-empty-state';
import { CartItemComponent } from '../../components/cart-item/cart-item';
import { CartSummary } from '../../components/cart-summary/cart-summary';
import type { CartItem } from '../../models/cart-item';
import { CartService } from '../../services/cart.service';

/**
 * Displays the shopping cart and coordinates product quantity and removal actions.
 * Cart state and persistence are delegated to CartService.
 */
@Component({
  selector: 'app-shopping-cart-page',
  imports: [CartEmptyState, CartItemComponent, CartSummary],
  templateUrl: './shopping-cart-page.html',
  styleUrl: './shopping-cart-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShoppingCartPage {
  /** Shared shopping cart state and operations. */
  private readonly cartService = inject(CartService);

  /** Current cart items exposed as a reactive signal. */
  protected readonly items = this.cartService.items;

  /** Total number of individual units in the cart. */
  protected readonly itemCount = this.cartService.itemCount;

  /** Total price before shipping or discounts. */
  protected readonly subtotal = this.cartService.subtotal;

  /**
   * Decreases the quantity of a cart item without removing its last unit.
   * @param item Cart item whose quantity should be decreased.
   */
  protected decreaseQuantity(item: CartItem): void {
    if (item.quantity <= 1) {
      return;
    }

    this.cartService.updateQuantity(item.product.id, item.quantity - 1);
  }

  /**
   * Increases the quantity of a cart item.
   * CartService enforces the available stock limit.
   * @param item Cart item whose quantity should be increased.
   */
  protected increaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(item.product.id, item.quantity + 1);
  }

  /**
   * Removes a product from the cart.
   * @param productId Identifier of the product to remove.
   */
  protected removeItem(productId: number): void {
    this.cartService.removeItem(productId);
  }

  /** Removes every item from the cart. */
  protected clearCart(): void {
    this.cartService.clear();
  }
}
