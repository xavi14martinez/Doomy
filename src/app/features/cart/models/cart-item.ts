import type { Product } from '../../products/models/product';

/**
 * Represents a product stored in the shopping cart.
 * The product data is kept as a snapshot so the cart remains usable
 * independently of subsequent catalogue requests.
 */
export interface CartItem {
  /** Product information captured when it was added to the cart. */
  product: Product;

  /** Number of units requested by the customer. */
  quantity: number;
}
