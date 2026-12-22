import type { CartItem } from '../../cart/models/cart-item';

export type { ShippingAddress } from '../../../shared/models/shipping-address';

/** Represents an order created through the demo checkout. */
export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: CartItem[];
  address: import('../../../shared/models/shipping-address').ShippingAddress;
  subtotal: number;
  shipping: number;
  total: number;
}

/** Available statuses for a simulated order. */
export type OrderStatus = 'processing' | 'shipped' | 'delivered';
