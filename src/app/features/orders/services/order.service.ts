import { isPlatformBrowser } from '@angular/common';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

import type { CartItem } from '../../cart/models/cart-item';
import type { Order, ShippingAddress } from '../models/order';

/** Local storage key used to persist customer orders. */
const ORDERS_STORAGE_KEY = 'doomy-orders';

/** Free shipping is used throughout the demo marketplace. */
const SHIPPING_COST = 0;

/**
 * Manages order creation, retrieval and browser persistence.
 * Orders are snapshots of the cart at checkout time.
 */
@Injectable({
  providedIn: 'root',
})
export class OrderService {
  /** Identifies whether the application is running in a browser. */
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /** Internal reactive collection of customer orders. */
  private readonly ordersState = signal<Order[]>(this.loadOrders());

  /** Read-only collection exposed to consuming components. */
  readonly orders = this.ordersState.asReadonly();

  /** Number of orders currently stored. */
  readonly orderCount = computed(() => this.ordersState().length);

  /**
   * Creates and persists an order from the current cart snapshot.
   *
   * @param items Products and quantities included in the purchase.
   * @param address Delivery address supplied during checkout.
   * @returns The created order, or null when the cart is empty.
   */
  createOrder(items: CartItem[], address: ShippingAddress): Order | null {
    if (items.length === 0) {
      return null;
    }

    const orderItems = items.map((item) => ({
      product: { ...item.product },
      quantity: item.quantity,
    }));

    const subtotal = orderItems.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0,
    );

    const order: Order = {
      id: this.generateOrderId(),
      createdAt: new Date().toISOString(),
      status: 'processing',
      items: orderItems,
      address: { ...address },
      subtotal,
      shipping: SHIPPING_COST,
      total: subtotal + SHIPPING_COST,
    };

    this.ordersState.update((orders) => [order, ...orders]);
    this.persistOrders();

    return order;
  }

  /**
   * Retrieves an order by its identifier.
   *
   * @param orderId Identifier of the requested order.
   */
  getOrderById(orderId: string): Order | undefined {
    return this.ordersState().find((order) => order.id === orderId);
  }

  /** Generates a readable identifier for a simulated order. */
  private generateOrderId(): string {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).slice(2, 7).toUpperCase();

    return `DMY-${timestamp}-${random}`;
  }

  /**
   * Restores previously persisted orders.
   * Invalid or unavailable storage data results in an empty order history.
   */
  private loadOrders(): Order[] {
    if (!this.isBrowser) {
      return [];
    }

    try {
      const storedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);

      if (!storedOrders) {
        return [];
      }

      const parsedOrders: unknown = JSON.parse(storedOrders);

      if (!Array.isArray(parsedOrders)) {
        return [];
      }

      return parsedOrders.filter((order): order is Order => this.isValidOrder(order));
    } catch {
      return [];
    }
  }

  /**
   * Checks whether persisted data contains the minimum required order structure.
   *
   * @param value Unknown value retrieved from local storage.
   */
  private isValidOrder(value: unknown): value is Order {
    if (typeof value !== 'object' || value === null) {
      return false;
    }

    const order = value as Record<string, unknown>;

    return (
      typeof order['id'] === 'string' &&
      typeof order['createdAt'] === 'string' &&
      typeof order['status'] === 'string' &&
      ['processing', 'shipped', 'delivered'].includes(order['status']) &&
      Array.isArray(order['items']) &&
      order['items'].length > 0 &&
      typeof order['address'] === 'object' &&
      order['address'] !== null &&
      typeof order['subtotal'] === 'number' &&
      typeof order['shipping'] === 'number' &&
      typeof order['total'] === 'number'
    );
  }

  /** Saves the current order history to browser storage. */
  private persistOrders(): void {
    if (!this.isBrowser) {
      return;
    }

    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(this.ordersState()));
    } catch {
      // Keep the in-memory order history available when storage is unavailable.
    }
  }
}
