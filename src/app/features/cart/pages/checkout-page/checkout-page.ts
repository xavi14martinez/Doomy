import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { CartEmptyState } from '../../components/cart-empty-state/cart-empty-state';
import { CartService } from '../../services/cart.service';
import type { Order, ShippingAddress } from '../../../orders/models/order';
import { OrderService } from '../../../orders/services/order.service';

/** Initial values for the simulated delivery form. */
const EMPTY_ADDRESS: ShippingAddress = {
  fullName: '',
  street: '',
  city: '',
  postalCode: '',
  province: '',
  phone: '',
};

/**
 * Collects delivery information and creates a simulated order.
 * No payment provider or real transaction is involved.
 */
@Component({
  selector: 'app-checkout-page',
  imports: [CurrencyPipe, FormsModule, RouterLink, CartEmptyState],
  templateUrl: './checkout-page.html',
  styleUrl: './checkout-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutPage {
  /** Shared shopping cart state and operations. */
  private readonly cartService = inject(CartService);

  /** Service responsible for order creation and persistence. */
  private readonly orderService = inject(OrderService);

  /** Current cart contents. */
  protected readonly items = this.cartService.items;

  /** Current cart subtotal. */
  protected readonly subtotal = this.cartService.subtotal;

  /** Delivery details entered by the customer. */
  protected address: ShippingAddress = { ...EMPTY_ADDRESS };

  /** Order created after a successful checkout submission. */
  protected readonly createdOrder = signal<Order | null>(null);

  /**
   * Creates an order from the current cart and clears the cart after success.
   * The created order remains visible as a confirmation on this page.
   */
  protected placeOrder(): void {
    const order = this.orderService.createOrder(this.items(), this.address);

    if (!order) {
      return;
    }

    this.createdOrder.set(order);
    this.cartService.clear();
  }
}
