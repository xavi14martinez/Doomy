import { TestBed } from '@angular/core/testing';

import type { Product } from '../../products/models/product';
import { CartService } from './cart.service';

describe('CartService', () => {
  let service: CartService;

  const STORAGE_KEY = 'techmarket-cart';

  /** Creates a product fixture for cart tests. */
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

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [CartService],
    });

    service = TestBed.inject(CartService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start with an empty cart', () => {
    expect(service.items()).toEqual([]);
    expect(service.itemCount()).toBe(0);
    expect(service.distinctItemCount()).toBe(0);
    expect(service.subtotal()).toBe(0);
  });

  it('should add a product to the cart', () => {
    const product = createProduct();

    service.addItem(product);

    expect(service.items()).toEqual([
      {
        product,
        quantity: 1,
      },
    ]);
  });

  it('should add multiple units of a product', () => {
    const product = createProduct();

    service.addItem(product, 3);

    expect(service.items()[0].quantity).toBe(3);
    expect(service.itemCount()).toBe(3);
  });

  it('should increase the quantity when adding an existing product', () => {
    const product = createProduct();

    service.addItem(product, 2);
    service.addItem(product, 3);

    expect(service.items()).toHaveLength(1);
    expect(service.items()[0].quantity).toBe(5);
  });

  it('should not exceed the available product stock', () => {
    const product = createProduct({ stock: 5 });

    service.addItem(product, 4);
    service.addItem(product, 4);

    expect(service.items()[0].quantity).toBe(5);
  });

  it('should ignore invalid quantities when adding a product', () => {
    const product = createProduct();

    service.addItem(product, 0);
    service.addItem(product, -2);
    service.addItem(product, 1.5);

    expect(service.items()).toEqual([]);
  });

  it('should not add products without available stock', () => {
    const product = createProduct({ stock: 0 });

    service.addItem(product);

    expect(service.items()).toEqual([]);
  });

  it('should update the quantity of an existing product', () => {
    const product = createProduct();

    service.addItem(product, 2);
    service.updateQuantity(product.id, 4);

    expect(service.items()[0].quantity).toBe(4);
  });

  it('should limit updated quantities to available stock', () => {
    const product = createProduct({ stock: 5 });

    service.addItem(product, 2);
    service.updateQuantity(product.id, 20);

    expect(service.items()[0].quantity).toBe(5);
  });

  it('should ignore non-integer quantity updates', () => {
    const product = createProduct();

    service.addItem(product, 2);
    service.updateQuantity(product.id, 2.5);

    expect(service.items()[0].quantity).toBe(2);
  });

  it('should remove a product when its quantity is set to zero', () => {
    const product = createProduct();

    service.addItem(product);
    service.updateQuantity(product.id, 0);

    expect(service.items()).toEqual([]);
  });

  it('should remove a product from the cart', () => {
    const firstProduct = createProduct();
    const secondProduct = createProduct({
      id: 2,
      title: 'Test Laptop',
      price: 999.99,
    });

    service.addItem(firstProduct);
    service.addItem(secondProduct);

    service.removeItem(firstProduct.id);

    expect(service.items()).toHaveLength(1);
    expect(service.items()[0].product.id).toBe(secondProduct.id);
  });

  it('should clear the entire cart', () => {
    service.addItem(createProduct());
    service.addItem(createProduct({ id: 2 }));

    service.clear();

    expect(service.items()).toEqual([]);
    expect(service.itemCount()).toBe(0);
    expect(service.subtotal()).toBe(0);
  });

  it('should calculate the total number of units', () => {
    service.addItem(createProduct(), 2);
    service.addItem(createProduct({ id: 2 }), 3);

    expect(service.itemCount()).toBe(5);
    expect(service.distinctItemCount()).toBe(2);
  });

  it('should calculate the cart subtotal', () => {
    service.addItem(createProduct({ price: 100 }), 2);
    service.addItem(createProduct({ id: 2, price: 50 }), 3);

    expect(service.subtotal()).toBe(350);
  });

  it('should persist cart changes to local storage', () => {
    const product = createProduct();

    service.addItem(product, 2);

    const storedCart = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');

    expect(storedCart).toEqual([
      {
        product,
        quantity: 2,
      },
    ]);
  });

  it('should restore cart data from local storage', () => {
    const product = createProduct();

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        {
          product,
          quantity: 3,
        },
      ]),
    );

    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      providers: [CartService],
    });

    const restoredService = TestBed.inject(CartService);

    expect(restoredService.items()).toEqual([
      {
        product,
        quantity: 3,
      },
    ]);
    expect(restoredService.itemCount()).toBe(3);
  });

  it('should ignore invalid persisted JSON', () => {
    localStorage.setItem(STORAGE_KEY, '{invalid-json');

    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      providers: [CartService],
    });

    const restoredService = TestBed.inject(CartService);

    expect(restoredService.items()).toEqual([]);
  });

  it('should ignore invalid cart entries when restoring data', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        {
          product: {
            id: 1,
            title: 'Valid Product',
            description: 'Valid description',
            category: 'electronics',
            price: 100,
            stock: 5,
            thumbnail: 'https://example.com/product.jpg',
          },
          quantity: 2,
        },
        {
          invalid: true,
        },
      ]),
    );

    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      providers: [CartService],
    });

    const restoredService = TestBed.inject(CartService);

    expect(restoredService.items()).toHaveLength(1);
    expect(restoredService.itemCount()).toBe(2);
  });
});
