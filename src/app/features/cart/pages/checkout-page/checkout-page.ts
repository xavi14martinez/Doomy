import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';

import { ProfileService } from '../../../account/services/profile.service';
import { CartEmptyState } from '../../components/cart-empty-state/cart-empty-state';
import { CheckoutAddressForm } from '../../components/checkout-address-form/checkout-address-form';
import { CheckoutConfirmation } from '../../components/checkout-confirmation/checkout-confirmation';
import { CheckoutOrderSummary } from '../../components/checkout-order-summary/checkout-order-summary';
import { CartService } from '../../services/cart.service';
import type { ShippingAddress } from '../../../../shared/models/shipping-address';
import type { Order } from '../../../orders/models/order';
import { OrderService } from '../../../orders/services/order.service';

/**
 * Coordinates checkout and displays the resulting order confirmation.
 * The customer's saved profile provides the initial delivery address.
 */
@Component({
  selector: 'app-checkout-page',
  imports: [CartEmptyState, CheckoutAddressForm, CheckoutConfirmation, CheckoutOrderSummary],
  templateUrl: './checkout-page.html',
  styleUrl: './checkout-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutPage {
  /** Shared shopping cart state and operations. */
  private readonly cartService = inject(CartService);

  /** Service responsible for order creation and persistence. */
  private readonly orderService = inject(OrderService);

  /** Saved customer information used to prefill the checkout form. */
  private readonly profileService = inject(ProfileService);

  /** Current cart contents. */
  protected readonly items = this.cartService.items;

  /** Current cart subtotal. */
  protected readonly subtotal = this.cartService.subtotal;

  /** Editable delivery address initialized from the customer's profile. */
  protected readonly address: ShippingAddress = this.getInitialAddress();

  /** Order created after a successful checkout submission. */
  protected readonly createdOrder = signal<Order | null>(null);

  /**
   * Builds an independent address object from the saved customer profile.
   * Checkout edits must not mutate the profile or its persisted address.
   */
  private getInitialAddress(): ShippingAddress {
    const profile = this.profileService.profile();

    return {
      fullName: `${profile.firstName} ${profile.lastName}`.trim(),
      street: profile.address.street,
      city: profile.address.city,
      postalCode: profile.address.postalCode,
      province: profile.address.province,
      phone: profile.phone || profile.address.phone,
    };
  }

  /**
   * Creates an order from the current cart and clears it after success.
   *
   * @param address Validated delivery address.
   */
  protected placeOrder(address: ShippingAddress): void {
    const order = this.orderService.createOrder(this.items(), { ...address });

    if (!order) {
      return;
    }

    this.createdOrder.set(order);
    this.cartService.clear();
  }
}
