import { computed, inject, Injectable, signal } from '@angular/core';

import { BrowserStorageService } from '../../../shared/services/browser-storage.service';
import type { ShippingAddress } from '../../../shared/models/shipping-address';
import type { CartItem } from '../../cart/models/cart-item';
import type { Product } from '../../products/models/product';
import type { Order } from '../models/order';

/** Local storage key used to persist customer orders. */
const ORDERS_STORAGE_KEY = 'doomy-orders';

/** Free shipping is used throughout the demo marketplace. */
const SHIPPING_COST = 0;

/** Required fields in a persisted shipping address. */
const ADDRESS_FIELDS = ['fullName', 'street', 'city', 'postalCode', 'province', 'phone'] as const;

/**
 * Manages order creation, retrieval and browser persistence.
 * Orders are snapshots of the cart at checkout time.
 */
@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private readonly storage = inject(BrowserStorageService);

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
    const parsedOrders = this.storage.get<unknown>(ORDERS_STORAGE_KEY);

    if (!Array.isArray(parsedOrders)) {
      return [];
    }

    return parsedOrders.filter((order): order is Order => this.isValidOrder(order));
  }

  /**
   * Checks that an order and all its nested data have valid structures.
   *
   * @param value Unknown value retrieved from browser storage.
   */
  private isValidOrder(value: unknown): value is Order {
    if (!this.isRecord(value)) {
      return false;
    }

    const status = value['status'];
    const items = value['items'];

    return (
      typeof value['id'] === 'string' &&
      value['id'].trim().length > 0 &&
      typeof value['createdAt'] === 'string' &&
      Number.isFinite(Date.parse(value['createdAt'])) &&
      (status === 'processing' || status === 'shipped' || status === 'delivered') &&
      Array.isArray(items) &&
      items.length > 0 &&
      items.every((item) => this.isValidOrderItem(item)) &&
      this.isValidAddress(value['address']) &&
      this.isNonNegativeFiniteNumber(value['subtotal']) &&
      this.isNonNegativeFiniteNumber(value['shipping']) &&
      this.isNonNegativeFiniteNumber(value['total'])
    );
  }

  /** Validates the structure of an order item and its product snapshot. */
  private isValidOrderItem(value: unknown): value is CartItem {
    if (!this.isRecord(value)) {
      return false;
    }

    return (
      Number.isInteger(value['quantity']) &&
      (value['quantity'] as number) > 0 &&
      this.isValidProduct(value['product'])
    );
  }

  /** Validates the required product fields stored in an order snapshot. */
  private isValidProduct(value: unknown): value is Product {
    if (!this.isRecord(value)) {
      return false;
    }

    return (
      Number.isInteger(value['id']) &&
      (value['id'] as number) > 0 &&
      typeof value['title'] === 'string' &&
      typeof value['description'] === 'string' &&
      typeof value['category'] === 'string' &&
      this.isNonNegativeFiniteNumber(value['price']) &&
      this.isNonNegativeFiniteNumber(value['stock']) &&
      typeof value['thumbnail'] === 'string'
    );
  }

  /** Validates all required shipping address fields. */
  private isValidAddress(value: unknown): value is ShippingAddress {
    if (!this.isRecord(value)) {
      return false;
    }

    return ADDRESS_FIELDS.every((field) => typeof value[field] === 'string');
  }

  /** Checks whether a value is a finite, non-negative number. */
  private isNonNegativeFiniteNumber(value: unknown): value is number {
    return typeof value === 'number' && Number.isFinite(value) && value >= 0;
  }

  /** Narrows an unknown value to a plain object record. */
  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }

  /** Saves the current order history to browser storage. */
  private persistOrders(): void {
    this.storage.set(ORDERS_STORAGE_KEY, this.ordersState());
  }
}
