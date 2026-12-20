import { isPlatformBrowser } from '@angular/common';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

import type { Product } from '../../products/models/product';
import type { CartItem } from '../models/cart-item';

/** Local storage key used to persist the shopping cart. */
const CART_STORAGE_KEY = 'techmarket-cart';

/**
 * Manages shopping cart state, calculations and browser persistence.
 * All cart operations are available through reactive signals.
 */
@Injectable({
  providedIn: 'root',
})
export class CartService {
  /** Identifies whether the application is running in a browser. */
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /** Internal reactive collection of cart items. */
  private readonly cartItems = signal<CartItem[]>(this.loadCart());

  /** Read-only collection exposed to consuming components. */
  readonly items = this.cartItems.asReadonly();

  /** Total number of individual units in the cart. */
  readonly itemCount = computed(() =>
    this.cartItems().reduce((total, item) => total + item.quantity, 0),
  );

  /** Number of different products in the cart. */
  readonly distinctItemCount = computed(() => this.cartItems().length);

  /** Total price of all products before shipping or discounts. */
  readonly subtotal = computed(() =>
    this.cartItems().reduce((total, item) => total + item.product.price * item.quantity, 0),
  );

  /**
   * Adds a product to the cart or increases its existing quantity.
   * Requested quantities cannot exceed the available product stock.
   *
   * @param product Product to add.
   * @param quantity Number of units to add.
   */
  addItem(product: Product, quantity = 1): void {
    if (!Number.isInteger(quantity) || quantity <= 0 || product.stock <= 0) {
      return;
    }

    this.cartItems.update((items) => {
      const existingItem = items.find((item) => item.product.id === product.id);

      if (existingItem) {
        return items.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: Math.min(item.quantity + quantity, product.stock),
              }
            : item,
        );
      }

      return [
        ...items,
        {
          product,
          quantity: Math.min(quantity, product.stock),
        },
      ];
    });

    this.persistCart();
  }

  /**
   * Updates the quantity of an existing product.
   * A quantity of zero or less removes the product from the cart.
   *
   * @param productId Identifier of the product to update.
   * @param quantity New requested quantity.
   */
  updateQuantity(productId: number, quantity: number): void {
    if (!Number.isInteger(quantity)) {
      return;
    }

    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }

    this.cartItems.update((items) =>
      items.map((item) =>
        item.product.id === productId
          ? {
              ...item,
              quantity: Math.min(quantity, item.product.stock),
            }
          : item,
      ),
    );

    this.persistCart();
  }

  /**
   * Removes a product from the cart.
   *
   * @param productId Identifier of the product to remove.
   */
  removeItem(productId: number): void {
    this.cartItems.update((items) => items.filter((item) => item.product.id !== productId));

    this.persistCart();
  }

  /** Removes every product from the cart. */
  clear(): void {
    this.cartItems.set([]);
    this.persistCart();
  }

  /**
   * Restores previously persisted cart data.
   * Invalid or unavailable storage data results in an empty cart.
   */
  private loadCart(): CartItem[] {
    if (!this.isBrowser) {
      return [];
    }

    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);

      if (!storedCart) {
        return [];
      }

      const parsedCart: unknown = JSON.parse(storedCart);

      if (!Array.isArray(parsedCart)) {
        return [];
      }

      return parsedCart.filter((item): item is CartItem => this.isValidCartItem(item));
    } catch {
      return [];
    }
  }

  /**
   * Checks whether persisted data has the minimum structure required
   * to represent a valid cart item.
   *
   * @param value Unknown value retrieved from local storage.
   */
  private isValidCartItem(value: unknown): value is CartItem {
    if (typeof value !== 'object' || value === null) {
      return false;
    }

    const item = value as Record<string, unknown>;
    const product = item['product'];

    if (
      typeof item['quantity'] !== 'number' ||
      !Number.isInteger(item['quantity']) ||
      item['quantity'] <= 0 ||
      typeof product !== 'object' ||
      product === null
    ) {
      return false;
    }

    const productData = product as Record<string, unknown>;

    return (
      typeof productData['id'] === 'number' &&
      typeof productData['title'] === 'string' &&
      typeof productData['description'] === 'string' &&
      typeof productData['category'] === 'string' &&
      typeof productData['price'] === 'number' &&
      typeof productData['stock'] === 'number' &&
      typeof productData['thumbnail'] === 'string'
    );
  }

  /** Saves the current cart state to browser storage. */
  private persistCart(): void {
    if (!this.isBrowser) {
      return;
    }

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.cartItems()));
    } catch {
      // Keep the in-memory cart available when browser storage is unavailable.
    }
  }
}
