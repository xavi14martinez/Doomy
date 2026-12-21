import { getOrderStatusLabel, ORDER_STATUS_LABELS } from './order-status';

describe('order-status', () => {
  it('should define a label for every supported status', () => {
    expect(Object.keys(ORDER_STATUS_LABELS)).toEqual(['processing', 'shipped', 'delivered']);
  });

  it('should return the processing label', () => {
    expect(getOrderStatusLabel('processing')).toBe('En preparación');
  });

  it('should return the shipped label', () => {
    expect(getOrderStatusLabel('shipped')).toBe('Enviado');
  });

  it('should return the delivered label', () => {
    expect(getOrderStatusLabel('delivered')).toBe('Entregado');
  });
});
