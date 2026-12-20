import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartEmptyState } from '../../components/cart-empty-state/cart-empty-state';
import { CheckoutAddressForm } from '../../components/checkout-address-form/checkout-address-form';
import { CheckoutOrderSummary } from '../../components/checkout-order-summary/checkout-order-summary';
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
 * Coordinates checkout and displays the resulting order confirmation.
 * Address collection and order summary presentation are delegated to child components.
 */
@Component({
  selector: 'app-checkout-page',
  imports: [CurrencyPipe, RouterLink, CartEmptyState, CheckoutAddressForm, CheckoutOrderSummary],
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

  /** Delivery details supplied by the address form. */
  protected readonly address: ShippingAddress = { ...EMPTY_ADDRESS };

  /** Order created after a successful checkout submission. */
  protected readonly createdOrder = signal<Order | null>(null);

  /**
   * Creates an order from the current cart and clears it after success.
   *
   * @param address Validated delivery address.
   */
  protected placeOrder(address: ShippingAddress): void {
    const order = this.orderService.createOrder(this.items(), address);

    if (!order) {
      return;
    }

    this.createdOrder.set(order);
    this.cartService.clear();
  }
}
