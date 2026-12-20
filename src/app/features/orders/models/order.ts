import type { CartItem } from '../../cart/models/cart-item';

/** Delivery information captured when an order is placed. */
export interface ShippingAddress {
  fullName: string;
  street: string;
  city: string;
  postalCode: string;
  province: string;
  phone: string;
}

/** Represents an order created through the demo checkout. */
export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: CartItem[];
  address: ShippingAddress;
  subtotal: number;
  shipping: number;
  total: number;
}

/** Available statuses for a simulated order. */
export type OrderStatus = 'processing' | 'shipped' | 'delivered';
