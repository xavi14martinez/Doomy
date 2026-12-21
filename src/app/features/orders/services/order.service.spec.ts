import { TestBed } from '@angular/core/testing';

import type { Product } from '../../products/models/product';
import type { CartItem } from '../../cart/models/cart-item';
import type { ShippingAddress } from '../models/order';
import { OrderService } from './order.service';

describe('OrderService', () => {
  let service: OrderService;

  const STORAGE_KEY = 'doomy-orders';

  const address: ShippingAddress = {
    fullName: 'Alex Morgan',
    street: '123 Demo Street',
    city: 'Barcelona',
    postalCode: '08001',
    province: 'Barcelona',
    phone: '600123456',
  };

  /** Creates a product fixture for order tests. */
  function createProduct(overrides: Partial<Product> = {}): Product {
    return {
      id: 1,
      title: 'Test Smartphone',
      description: 'A smartphone for testing purposes.',
      category: 'smartphones',
      price: 499.99,
      stock: 10,
      thumbnail: 'https://example.com/smartphone.jpg',
      ...overrides,
    };
  }

  /** Creates a cart item fixture for order tests. */
  function createCartItem(productOverrides: Partial<Product> = {}, quantity = 1): CartItem {
    return {
      product: createProduct(productOverrides),
      quantity,
    };
  }

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [OrderService],
    });

    service = TestBed.inject(OrderService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start with an empty order history', () => {
    expect(service.orders()).toEqual([]);
    expect(service.orderCount()).toBe(0);
  });

  it('should create an order from the provided cart items', () => {
    const items = [createCartItem({}, 2)];

    const order = service.createOrder(items, address);

    expect(order).not.toBeNull();
    expect(order?.items).toEqual(items);
    expect(order?.address).toEqual(address);
    expect(order?.status).toBe('processing');
    expect(order?.subtotal).toBe(999.98);
    expect(order?.shipping).toBe(0);
    expect(order?.total).toBe(999.98);
  });

  it('should generate a unique order identifier', () => {
    const firstOrder = service.createOrder([createCartItem()], address);
    const secondOrder = service.createOrder([createCartItem()], address);

    expect(firstOrder?.id).toMatch(/^DMY-/);
    expect(secondOrder?.id).toMatch(/^DMY-/);
    expect(firstOrder?.id).not.toBe(secondOrder?.id);
  });

  it('should add newly created orders to the beginning of the history', () => {
    const firstOrder = service.createOrder([createCartItem()], address);
    const secondOrder = service.createOrder(
      [createCartItem({ id: 2, title: 'Test Laptop' })],
      address,
    );

    expect(service.orders()).toEqual([secondOrder, firstOrder]);
    expect(service.orderCount()).toBe(2);
  });

  it('should not create an order when the cart is empty', () => {
    const order = service.createOrder([], address);

    expect(order).toBeNull();
    expect(service.orders()).toEqual([]);
  });

  it('should calculate the total from all order items', () => {
    const items = [createCartItem({ price: 100 }, 2), createCartItem({ id: 2, price: 50 }, 3)];

    const order = service.createOrder(items, address);

    expect(order?.subtotal).toBe(350);
    expect(order?.total).toBe(350);
  });

  it('should store a snapshot of the cart items', () => {
    const item = createCartItem();
    const order = service.createOrder([item], address);

    item.quantity = 5;
    item.product.title = 'Updated Product';

    expect(order?.items[0].quantity).toBe(1);
    expect(order?.items[0].product.title).toBe('Test Smartphone');
  });

  it('should retrieve an order by its identifier', () => {
    const order = service.createOrder([createCartItem()], address);

    expect(service.getOrderById(order!.id)).toEqual(order);
  });

  it('should return undefined for an unknown order identifier', () => {
    expect(service.getOrderById('unknown-order')).toBeUndefined();
  });

  it('should persist created orders to local storage', () => {
    const order = service.createOrder([createCartItem()], address);
    const storedOrders = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');

    expect(storedOrders).toEqual([order]);
  });

  it('should restore persisted orders from local storage', () => {
    const order = {
      id: 'DMY-TEST-12345',
      createdAt: '2026-12-21T00:00:00.000Z',
      status: 'processing',
      items: [createCartItem()],
      address,
      subtotal: 499.99,
      shipping: 0,
      total: 499.99,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify([order]));

    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      providers: [OrderService],
    });

    const restoredService = TestBed.inject(OrderService);

    expect(restoredService.orders()).toEqual([order]);
    expect(restoredService.orderCount()).toBe(1);
  });

  it('should ignore invalid persisted JSON', () => {
    localStorage.setItem(STORAGE_KEY, '{invalid-json');

    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      providers: [OrderService],
    });

    const restoredService = TestBed.inject(OrderService);

    expect(restoredService.orders()).toEqual([]);
  });

  it('should ignore invalid persisted order entries', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        {
          id: 'DMY-VALID-12345',
          createdAt: '2026-12-21T00:00:00.000Z',
          status: 'processing',
          items: [createCartItem()],
          address,
          subtotal: 499.99,
          shipping: 0,
          total: 499.99,
        },
        {
          invalid: true,
        },
      ]),
    );

    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      providers: [OrderService],
    });

    const restoredService = TestBed.inject(OrderService);

    expect(restoredService.orders()).toHaveLength(1);
  });
});
