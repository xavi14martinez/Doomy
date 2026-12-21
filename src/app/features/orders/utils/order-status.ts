import type { OrderStatus } from '../models/order';

/** Localized labels for every supported order status. */
export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  processing: 'En preparación',
  shipped: 'Enviado',
  delivered: 'Entregado',
};

/**
 * Returns the localized label associated with an order status.
 *
 * @param status Internal order status.
 * @returns Human-readable status label.
 */
export function getOrderStatusLabel(status: OrderStatus): string {
  return ORDER_STATUS_LABELS[status];
}
